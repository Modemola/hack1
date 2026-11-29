/**
 * Check an offer email from the command line, with no app, wallet or Pakka server involved.
 *
 *   pnpm check-email path/to/offer.eml        check a real email (real DNS lookup)
 *   pnpm check-email --sample genuine         try a demo email: genuine | tampered | scam
 *   cat offer.eml | pnpm check-email -        read from stdin
 *
 * Options: --json (machine-readable), --offline (skip the onchain lookup).
 *
 * The offer id is computed here from the email's own signature, then looked up directly in the
 * PakkaRegistry contract on Base Sepolia, so the answer doesn't depend on trusting Pakka.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createPublicClient, http, type Hex } from "viem";
import { baseSepolia } from "viem/chains";
import { analyzeEmail, makeDemoEmail, type AnalysisReport } from "../src/index.js";
import { pakkaRegistryAbi } from "../../contracts/abi.js";
import deployment from "../../contracts/deployments/baseSepolia.json" with { type: "json" };

const STATUS = ["Not recorded", "On track", "Delayed", "Revoked", "Joined on time", "Joined late"];

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const json = flag("--json");
const offline = flag("--offline");
const tty = process.stdout.isTTY && !json;
const paint = (code: string) => (s: string) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const bold = paint("1"), dim = paint("2"), green = paint("32"), amber = paint("33"), red = paint("31");

function usage(): never {
  console.error(`Usage:
  pnpm check-email <file.eml>          check an offer email (use - for stdin)
  pnpm check-email --sample <kind>     genuine | tampered | scam
Options: --json, --offline`);
  process.exit(2);
}

async function readInput(): Promise<string> {
  const sampleAt = args.indexOf("--sample");
  if (sampleAt >= 0) {
    const kind = args[sampleAt + 1];
    if (kind === "genuine") return makeDemoEmail({ company: "nimbus", kind: "OFFER" });
    if (kind === "tampered") return (await makeDemoEmail({ company: "nimbus", kind: "OFFER" })).replace("6,50,000", "16,50,000");
    if (kind === "scam") return makeDemoEmail({ company: "scam", kind: "SCAM" });
    usage();
  }
  const file = args.find((a) => !a.startsWith("--"));
  if (!file) usage();
  if (file === "-") return readFileSync(0, "utf8");
  // pnpm runs this from the package folder; resolve paths against where the command was typed.
  return readFileSync(resolve(process.env.INIT_CWD ?? process.cwd(), file), "utf8");
}

export async function lookUp(emailId: Hex) {
  const client = createPublicClient({ chain: baseSepolia, transport: http(process.env.RPC_URL ?? "https://sepolia.base.org", { timeout: 10_000 }) });
  const registry = { address: deployment.contracts.PakkaRegistry as Hex, abi: pakkaRegistryAbi } as const;
  const used = await client.readContract({ ...registry, functionName: "emailUsed", args: [emailId] });
  if (!used) return { recorded: false as const };
  const offer = await client.readContract({ ...registry, functionName: "getOffer", args: [emailId] });
  // emailUsed is also true for update emails (postponements etc.), which aren't offers themselves.
  return { recorded: true as const, isOffer: offer.status !== 0, status: STATUS[offer.status], domain: offer.domain, postponements: offer.postponements };
}

function print(r: AnalysisReport, chain: Awaited<ReturnType<typeof lookUp>> | { error: string } | null) {
  const tone = r.verdict === "verified" ? green : r.verdict === "warning" ? amber : red;
  const mark = r.verdict === "verified" ? "✓" : r.verdict === "warning" ? "!" : "✗";
  console.log(`\n${tone(bold(`${mark} ${r.headline}`))}`);
  console.log(`  ${r.detail}\n`);
  const rows: [string, string | undefined][] = [
    ["From", r.sender.address],
    ["Signature", r.dkim.status === "pass" ? `valid (signed by ${r.dkim.signingDomain ?? r.dkim.domain})` : r.dkim.status === "none" ? "none" : "does not match"],
    ["Kind", r.email.kind.toLowerCase()],
    ["Role", r.offer.role?.value],
    ["Pay", r.offer.ctc?.value],
    ["Joining", r.offer.joinDate?.value],
  ];
  for (const [k, v] of rows) if (v) console.log(`  ${dim(k.padEnd(10))} ${v}`);
  for (const f of r.flags) console.log(`  ${f.severity === "high" ? red("⚑") : amber("⚑")} ${f.message}`);
  if (r.emailId && r.verdict !== "danger") {
    console.log(`\n  ${dim("Offer id".padEnd(10))} ${r.emailId}`);
    if (!chain) console.log(`  ${dim("Onchain".padEnd(10))} not checked (--offline)`);
    else if ("error" in chain) console.log(`  ${dim("Onchain".padEnd(10))} couldn't reach Base Sepolia (${chain.error})`);
    else if (!chain.recorded) console.log(`  ${dim("Onchain".padEnd(10))} not recorded on Pakka yet`);
    else if (!chain.isOffer) console.log(`  ${dim("Onchain".padEnd(10))} this update email is already recorded on Pakka`);
    else
      console.log(
        `  ${dim("Onchain".padEnd(10))} ${green("recorded")} · ${chain.domain} · ${chain.status}${chain.postponements ? ` · postponed ${chain.postponements}×` : ""}`,
      );
  }
  if (r.sender.isDemo) console.log(`\n  ${dim(`${r.sender.domain} is a fictional demo company, signed with Pakka's published demo key.`)}`);
  console.log();
}

const raw = await readInput().catch((e: NodeJS.ErrnoException) => {
  console.error(e.code === "ENOENT" ? `No such file: ${e.path}` : `Couldn't read the email: ${e.message}`);
  process.exit(2);
});
const report = await analyzeEmail(raw, { ai: false });
let chain: Awaited<ReturnType<typeof lookUp>> | { error: string } | null = null;
if (report.emailId && !offline) {
  chain = await lookUp(report.emailId).catch((e: unknown) => ({ error: e instanceof Error ? e.message.split("\n")[0] : String(e) }));
}
if (json) console.log(JSON.stringify({ ...report, onchain: chain }, null, 2));
else print(report, chain);
process.exitCode = report.verdict === "danger" ? 1 : 0;
