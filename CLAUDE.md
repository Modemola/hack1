# Pakka

Job offers you can verify, and joining dates with money behind them. Built for ChainShift 2026 (Hack4Hack), tracks Identity, privacy and credentials · Stablecoin payments, on Base Sepolia.

## Source documents (never edit)

| File | Authority |
|---|---|
| hack.md | Hackathon brief and judging criteria |
| docs/PITCH.md | Product story, demo script, judge Q&A |
| design.md | Visual design: theme, accent color, fonts, rules |

Where a plan and reality disagree, reality wins: note the change in docs/PRD-DELTA.md as a numbered entry.

## Layout

- `packages/verifier`: DKIM verification, offer extraction, red flags, AI read, EIP-712 attestations (vitest: `pnpm test:verifier`)
- `packages/contracts`: PakkaRegistry, JoiningGuarantee, TestUSD (Hardhat: `pnpm test:contracts`)
- `apps/web`: Next.js 15 app (`pnpm lint && pnpm typecheck` in apps/web; browser test `node e2e/demo-flow.cjs <url>`)

## Non-negotiables

- **Verify against official sources.** Never write a package version, contract address, function signature or protocol behaviour from memory. Check the package source, docs or live chain state. If you can't verify it, write UNVERIFIED.
- **No fake data.** No mocked contract responses, made-up balances or frontend-only numbers in the main flow. Demo mode is always labelled.
- **Never commit secrets.** `.env.local` stays ignored. The only key in the repo is the documented demo DKIM key for the fictional `.demo` TLD.
- **Proof first.** After meaningful work, update `evidence/` (what works, commands run, tx hashes, screenshots).
- **Be honest about limits.** Keep the README's Known limits list current. Never claim a test passed on a network it didn't run on.
- **Follow design.md.** One accent color, used once per screen for the main action. No new colors or fonts without updating design.md.
- **Plain language** in the UI and docs: short sentences, no crypto jargon in the main flow.
