import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, CircleAlert, ExternalLink, HelpCircle } from "lucide-react";
import { checkLifecycle, contractFacts, lifecycleSteps, type CheckedStep } from "@/lib/proof";
import { addresses, addressUrl, chain, txUrl } from "@/lib/config";
import { shortAddress, usd } from "@/lib/format";

// Transactions never change, so a 10-minute cache keeps the chain checks cheap.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Proof · Pakka",
  description: "Pakka isn't a mock. Every step of a full run, checked live against the contracts on Base Sepolia.",
};

const REPO = "https://github.com/Modemola/hack1";

export default async function ProofPage() {
  const hasRun = lifecycleSteps().length > 0;
  const [steps, facts] = await Promise.all([checkLifecycle(), contractFacts()]);
  const confirmed = steps.filter((s) => s.ok).length;
  const wired = facts.escrowRegistry?.toLowerCase() === addresses.registry.toLowerCase();

  return (
    <div className="grid gap-8 max-w-3xl">
      <div>
        <p className="text-sm font-semibold text-muted">Proof</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">It&apos;s not a mock</h1>
        <p className="text-muted mt-3">
          Everything below is checked against {chain.name} each time this page refreshes: the contracts, and every transaction of one full run, from a
          candidate recording an offer to being paid when the company revoked it. Open any of them on the block explorer yourself.
        </p>
      </div>

      <section className="card p-5 grid gap-3" aria-labelledby="contracts">
        <h2 id="contracts" className="font-display text-xl font-bold">
          The contracts
        </h2>
        <ul className="grid gap-2 text-sm">
          <Check ok={facts.deployed.registry} label="Offer registry is deployed" href={addressUrl(addresses.registry)} detail={shortAddress(addresses.registry)} />
          <Check ok={facts.deployed.escrow} label="Joining guarantee contract is deployed" href={addressUrl(addresses.escrow)} detail={shortAddress(addresses.escrow)} />
          <Check ok={facts.deployed.usd} label="Test stablecoin (pUSD) is deployed" href={addressUrl(addresses.usd)} detail={shortAddress(addresses.usd)} />
          <Check ok={wired} label="The guarantee contract reports outcomes to the registry, so payouts and Promise Scores can't disagree" />
          <Check
            ok={facts.registryVerifier ? true : false}
            label="Email checks are signed by one verifier key"
            detail={facts.registryVerifier ? shortAddress(facts.registryVerifier) : undefined}
            href={facts.registryVerifier ? addressUrl(facts.registryVerifier) : undefined}
            note="Today this key is trusted to run the signature check honestly. The roadmap moves the check onchain with zkEmail."
          />
          {facts.escrowDemoMode !== undefined && (
            <li className="flex gap-2.5">
              <HelpCircle className="size-4 shrink-0 mt-0.5 text-muted" aria-hidden />
              <span>
                Demo mode is <strong>{facts.escrowDemoMode ? "on" : "off"}</strong>
                {facts.escrowDemoMode
                  ? ": either side can fast-forward an offer's clock to show a delay in a minute. A production deployment turns it off."
                  : "."}
              </span>
            </li>
          )}
        </ul>
      </section>

      <section aria-labelledby="run">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 id="run" className="font-display text-xl font-bold">
            One full run, step by step
          </h2>
          {hasRun && (
            <p className="text-sm text-muted">
              {confirmed} of {steps.length} confirmed onchain
            </p>
          )}
        </div>
        {!hasRun ? (
          <p className="text-sm text-muted">No reference run is recorded for this network. Try the demo from the home page instead.</p>
        ) : (
          <ol className="grid gap-3">
            {steps.map((s, i) => (
              <Step key={s.hash} n={i + 1} step={s} />
            ))}
          </ol>
        )}
      </section>

      <section className="card p-5 text-sm grid gap-2" aria-labelledby="yourself">
        <h2 id="yourself" className="font-display text-lg font-bold">
          Check it yourself
        </h2>
        <ul className="grid gap-1.5 text-muted list-disc pl-5">
          <li>
            Try the three sample emails on the{" "}
            <Link className="underline underline-offset-2" href="/">
              home page
            </Link>
            , then record one with an instant guest wallet. It takes under a minute and needs no crypto.
          </li>
          <li>
            Everything on the record, read live:{" "}
            <Link className="underline underline-offset-2" href="/activity">
              Activity
            </Link>
            .
          </li>
          <li>
            The code, the unit tests that run on every push, and screenshots of every step are in the{" "}
            <a className="underline underline-offset-2" href={`${REPO}/tree/main/evidence`} target="_blank" rel="noreferrer">
              evidence folder
            </a>{" "}
            of the{" "}
            <a className="underline underline-offset-2" href={REPO} target="_blank" rel="noreferrer">
              repository
            </a>
            .
          </li>
        </ul>
      </section>
    </div>
  );
}

function Check({ ok, label, detail, href, note }: { ok: boolean; label: string; detail?: string; href?: string; note?: string }) {
  return (
    <li className="flex gap-2.5">
      {ok ? <CheckCircle2 className="size-4 shrink-0 mt-0.5 text-verified" aria-label="Confirmed" /> : <CircleAlert className="size-4 shrink-0 mt-0.5 text-warn" aria-label="Not confirmed" />}
      <span className="min-w-0">
        {label}
        {detail && (
          <>
            {" · "}
            {href ? (
              <a className="font-mono underline underline-offset-2" href={href} target="_blank" rel="noreferrer">
                {detail}
              </a>
            ) : (
              <span className="font-mono">{detail}</span>
            )}
          </>
        )}
        {note && <span className="block text-muted mt-0.5">{note}</span>}
      </span>
    </li>
  );
}

/** One plain-language fact per Pakka event, read from the decoded log. */
function describe(name: string, a: Record<string, unknown>): string | null {
  const money = (v: unknown) => usd(BigInt(v as bigint), 2);
  switch (name) {
    case "OfferRecorded":
      return `Offer from ${a.domain}${a.escrowed ? ", backed by a guarantee" : ""}`;
    case "OfferPostponed":
      return `Joining moved to ${new Date(Number(a.newDate) * 1000).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`;
    case "CompanyVerified":
      return `Wallet ${shortAddress(String(a.wallet))} now speaks for ${a.domain}`;
    case "Created":
      return `${money(a.amount)} locked`;
    case "Accepted":
      return Number(a.pledge) ? `Accepted, with a ${money(a.pledge)} refundable pledge` : "Accepted";
    case "Warped":
      return `Clock moved forward ${Math.round(Number(a.seconds_) / 86400)} days (demo only)`;
    case "StipendClaimed":
      return `${money(a.amount)} paid to the candidate`;
    case "Postponed":
      return `Joining moved to ${new Date(Number(a.newDate) * 1000).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`;
    case "Revoked":
      return `${money(a.toCandidate)} paid to the candidate`;
    case "OfferRevoked":
      return "Recorded as revoked on the company's Promise Score";
    default:
      return null;
  }
}

function Step({ n, step }: { n: number; step: CheckedStep }) {
  const href = txUrl(step.hash);
  const facts = [...new Set(step.events.map((e) => describe(e.name, e.args)).filter(Boolean) as string[])];
  return (
    <li className="card p-4 sm:p-5 grid gap-2">
      <div className="flex items-start gap-3">
        <span className="grid place-items-center size-7 shrink-0 rounded-full bg-sunk text-xs font-semibold tabular">{n}</span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{step.title}</p>
          <p className="text-sm text-muted">{step.proves}</p>
        </div>
      </div>
      {facts.length > 0 && (
        <ul className="pl-10 text-sm grid gap-0.5">
          {facts.map((f) => (
            <li key={f} className="font-medium">
              {f}
            </li>
          ))}
        </ul>
      )}
      <div className="pl-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        {step.ok === true && (
          <span className="inline-flex items-center gap-1 font-semibold text-verified">
            <CheckCircle2 className="size-3.5" aria-hidden /> Confirmed in block {step.block?.toLocaleString("en-US")}
            {step.time ? `, ${new Date(step.time * 1000).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC` : ""}
          </span>
        )}
        {step.ok === false && <span className="font-semibold text-danger">This transaction failed onchain</span>}
        {step.ok === null && <span className="text-muted">Couldn&apos;t reach the chain to check this one right now</span>}
        {href && (
          <a className="inline-flex items-center gap-1 text-muted hover:text-ink underline underline-offset-2 font-mono" href={href} target="_blank" rel="noreferrer">
            {step.hash.slice(0, 10)}…{step.hash.slice(-6)} <ExternalLink className="size-3" />
          </a>
        )}
      </div>
    </li>
  );
}
