# Evidence

Proof that Pakka works, so nothing has to be taken on trust. Every hash below links to Base Sepolia's block explorer.

## 1. One full lifecycle on Base Sepolia

A real run against the deployed contracts, in order. Read straight from the contracts' event logs (blocks 64,057,996 to 64,058,456).

| Step | Event | Transaction |
|---|---|---|
| Contracts deployed, verifier key set | `VerifierChanged` | [`0x23dc35f2…`](https://sepolia.basescan.org/tx/0x23dc35f25c829a9b06a7c1387f388fab82921a1b32423ce5a85a035a9429d3d6) |
| Guarantee contract allowed to report outcomes | `ReporterSet` | [`0x2a77ac76…`](https://sepolia.basescan.org/tx/0x2a77ac7681d1075635c79b3690b955f94876ce7dc320b1c6f27e68e0a091a7b7) |
| Candidate records a DKIM-verified offer from `nimbus.demo` | `OfferRecorded` | [`0x31b56953…`](https://sepolia.basescan.org/tx/0x31b569538acae0c171853e1cc7166af0b0433b19976693c57ccd7a295cccab7f) |
| Candidate records the company's postponement email | `OfferPostponed` | [`0x96961d69…`](https://sepolia.basescan.org/tx/0x96961d69ca49d6765217f7126006bb6cc4e1f23d31fd343481f4e40439cd4f9c) |
| Company proves its domain with a signed email | `CompanyVerified` | [`0x20f63dc8…`](https://sepolia.basescan.org/tx/0x20f63dc8f2cda3d0a0e28b6a6d4e400c03ff3f3792c26554bbb43a83e5b99fe9) |
| Company locks a $1,500 joining guarantee | `Created` | [`0x31e1ef08…`](https://sepolia.basescan.org/tx/0x31e1ef083975b4721925b014ca694b717c4f664c3afbcdc96ab004b5036b3def) |
| Candidate accepts (with a $25 refundable pledge) | `Accepted` | [`0x789ecbfb…`](https://sepolia.basescan.org/tx/0x789ecbfb6e8be45d1ed2993c941ac4c739ee2126e28da76355f106d45622bed5) |
| Demo time machine: joining slips by 30 days | `Warped` | [`0x185f4ecd…`](https://sepolia.basescan.org/tx/0x185f4ecd70e6277a9b5e39edaec37d926894eca2af4e05631c40346630b7faa0) |
| Candidate claims the streamed stipend: **$212.76** | `StipendClaimed` | [`0xf884a205…`](https://sepolia.basescan.org/tx/0xf884a2050edcf2e91bc49c23ffb3a3695d0dbf40962f9b5e922d2cb758d9e002) |
| Company postpones again (the stipend keeps running) | `Postponed` | [`0xe1a8321b…`](https://sepolia.basescan.org/tx/0xe1a8321bc34f967a462b371476feeb3c6a3f6a9a4dbf5def1920273e95b251dd) |
| Company revokes: candidate receives **$1,312.24** and the Promise Score drops | `Revoked` + `OfferRevoked` | [`0x156c8718…`](https://sepolia.basescan.org/tx/0x156c8718d4c122f46c5d8ec945aed9b9a09342a2c37501c629a61b46b61c4e9d) |

The money is pUSD, a test stablecoin with an open faucet; the demo deployment runs on testnet only, as the hackathon requires.

## 2. Contracts

| Contract | Address |
|---|---|
| PakkaRegistry | [`0x5c83d1257624cb1cf85d2820d68a3408bb5e3caf`](https://sepolia.basescan.org/address/0x5c83d1257624cb1cf85d2820d68a3408bb5e3caf) |
| JoiningGuarantee (demo mode) | [`0x7fabf0ab3f26d476cd22c3736d02198b94551012`](https://sepolia.basescan.org/address/0x7fabf0ab3f26d476cd22c3736d02198b94551012) |
| TestUSD (pUSD) | [`0x13423e285d2fafde534afedfce20fc188745f4a1`](https://sepolia.basescan.org/address/0x13423e285d2fafde534afedfce20fc188745f4a1) |

## 3. Tests

[`test-output.txt`](test-output.txt) is the raw output of the unit tests (27 verifier tests, 18 contract tests). CI runs them on every push: see the repository's Actions tab.

The browser test (`apps/web/e2e/demo-flow.cjs`) drives the whole two-sided demo, 21 steps, as candidate and company, including pasting an email on a phone. Its latest full pass (all 21 steps, no console errors) was on a local chain; the screenshots prefixed `local-` come from that run.

`check-email-output.txt` is the command-line checker (`pnpm check-email --sample …`) run against all three sample emails, including the live Base Sepolia lookup. CI runs it on every push too.

## 4. Screenshots

| File | What it shows |
|---|---|
| `local-02-scam-detected.png` | A validly signed email from a lookalike domain asking for a deposit: flagged as a scam |
| `local-03-tampered-detected.png` | A real offer with the salary edited after sending: signature breaks, marked fake |
| `local-04-genuine-verified.png` | A genuine offer: signature checks out, role, pay and joining date read |
| `local-05-offer-recorded.png` | The offer recorded onchain from a guest wallet |
| `local-06-already-recorded.png` | The same email dropped again shows the existing record instead of recording twice |
| `local-07-offer-proof.png` | The public, shareable proof page for an offer |
| `local-11-guarantee-offered.png` | A $1,500 joining guarantee locked by the company |
| `local-12-stipend-streaming.png` | Joining has slipped: the stipend streams to the candidate every second |
| `local-14-revoked-payout.png` | The company revokes; the candidate is paid out |
| `local-16-company-score.png` | The company's public Promise Score |
| `local-19-phone-verified.png` | The verifier on a phone |
| `sepolia-proof.png` | The in-app proof page: every transaction above, checked live against Base Sepolia (9 of 9 confirmed) |
| `sepolia-guarantee-revoked.png` | The revoked guarantee on Base Sepolia: $1,525 paid to the candidate (whole guarantee plus pledge) |
| `sepolia-activity.png` | Totals and latest activity read live from the Base Sepolia contracts |
| `sepolia-compare.png` | Comparing companies, live data |
| `sepolia-offer-page.png` | A real recorded offer's proof page on Base Sepolia |
| `sepolia-home-stats.png` | Home page with live network totals |
| `sepolia-og-*.png` | Link-preview images for the home page, a company and an offer |
