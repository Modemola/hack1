# Submission checklist

Don't submit until every box is ticked. ✅ done · ⏳ needs you · 🔧 in progress

## Proof

- ✅ A real onchain transaction in the first lines of the README (the $1,312.24 revoke payout)
- ✅ Contract addresses in a table, each linked to BaseScan (README and `evidence/`)
- ✅ `evidence/` folder: full lifecycle tx table, test output, screenshots
- ✅ No fake data in the main flow; demo mode, test money and fictional `.demo` companies are labelled everywhere

## Judge experience

- ⏳ Live link works in a private browser window (deploy to Vercel, then try it logged out)
- ✅ One link to try the core feature with no setup: the sample buttons and the instant guest wallet
- ⏳ Demo video under 5 minutes that opens a real transaction on BaseScan (script in `docs/PITCH.md`; the captioned draft needs your voice-over and the explorer moment)
- 🔧 Reproduce commands tested on a fresh clone (CI does `pnpm install --frozen-lockfile` and runs the tests on every push)

## Fit with the brief

- ✅ Every line of the brief in `hack.md` maps to a feature (table at the bottom of `hack.md`)
- ✅ README section "Why it has to be onchain" in the brief's own words
- ⏳ Correct tracks selected on the form: **Identity, privacy and credentials** (main), **Stablecoin payments**. Enter any extra tracks offered (best UX, build in public).

## Extra credit

- ⏳ 3 or more build-in-public posts tagging Hack4Hack (drafts below)
- ✅ Known limits section in the README
- ➖ SDK or template: `packages/verifier` could be published to npm as a DKIM offer checker; optional

## Safety

- ✅ No `.env`, seed phrases or private keys committed. `git ls-files | grep -E '\.env|seed|key'` lists only `apps/web/.env.production` (public contract addresses) and `packages/verifier/fixtures/demo-keys.json` (the published demo key for the fictional `.demo` TLD, by design)
- ✅ License file (MIT)

## Team and registration

- ⏳ Teammate found and added (2 to 4 people required)
- ⏳ Registered on Hack4Hack before **16 December 2026**
- ⏳ Team names and handles added to the README header (`Team _to be added_`)

## GitHub profile (judges click your name)

- ⏳ Make the repository public before submitting
- ⏳ Bio that says what you build, pinned repo with a description, topics and the live link

---

## Pre-written answers for the form

**Project name:** Pakka

**One-liner:** Verify a job offer email, see which employers keep their joining dates, and get paid while you wait.

**Short description (≈60 words):** Pakka checks the cryptographic signature (DKIM) on an offer email to catch fakes and edited letters, then records the offer onchain. Each company builds a public Promise Score from verified emails that nobody can edit. Employers can lock a stablecoin joining guarantee: if joining slips, a stipend streams to the candidate every second; if they revoke, the candidate keeps the rest.

**Problem:** Infosys, Wipro and TCS postponed joining for 10,000+ freshers; Tech Mahindra left 1,000+ waiting for nearly a year. 46% of job seekers who met fake offers lost money. An offer letter is a promise with no teeth.

**Tracks:** Identity, privacy and credentials; Stablecoin payments.

**Chain:** Base Sepolia. Contracts: PakkaRegistry `0x5c83d1257624cb1cf85d2820d68a3408bb5e3caf`, JoiningGuarantee `0x7fabf0ab3f26d476cd22c3736d02198b94551012`, TestUSD `0x13423e285d2fafde534afedfce20fc188745f4a1`.

**Proof transaction:** https://sepolia.basescan.org/tx/0x156c8718d4c122f46c5d8ec945aed9b9a09342a2c37501c629a61b46b61c4e9d

**How to try it:** Open the live link, click the three sample emails, then record the genuine one with an instant guest wallet. No wallet or sign-up needed.

## Build-in-public post drafts

1. *Day one:* "Building Pakka for #ChainShift2026 @Hack4Hack: drop in a job offer email and know in seconds if it's real. Every company mail server signs its email (DKIM), so an edited salary or a lookalike domain can't pass. 🧵"
2. *Onchain:* "Pakka now records verified offers on Base Sepolia. Each company gets a Promise Score built only from verified emails, which nobody (including us) can edit. #ChainShift2026"
3. *Money:* "The part I'm proudest of: when a company delays your joining, a stablecoin stipend streams to you every second from an escrow they can't pull back. Real tx: [link] #ChainShift2026 @Hack4Hack"
