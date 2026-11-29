# Pakka pitch kit

## One line

Pakka makes a job offer something you can verify and something with money behind it: candidates can prove an offer is genuine, see which companies keep their joining dates, and get paid while they wait when a company doesn't.

## 60-second spoken pitch

> Infosys, Wipro and TCS have postponed joining for more than ten thousand freshers. Tech Mahindra left a thousand graduates waiting for nearly a year. And students keep losing money to fake offer letters that copy real company logos.
>
> An offer letter is a promise with no teeth. Pakka gives it teeth.
>
> First, verify. Every company's mail server signs its emails. Drop your offer email into Pakka and in two seconds you know if it's genuine, edited, or a scam from a lookalike domain.
>
> Second, record. Your verified offer, and any postponement, goes onchain. Every company builds a public Promise Score from real, verified emails that it can't edit or delete.
>
> Third, guarantee. Employers who mean it lock a joining guarantee in stablecoins. If joining slips, a stipend streams to the candidate every second. If they revoke, the candidate keeps the rest.
>
> Students can use Pakka today, without waiting for any employer to sign up. Employers who opt in get a badge that wins them the best candidates.

## Demo video script (4:30)

Follows the playbook: one-liner, problem, the live flow, a real transaction on the explorer, an attack being caught, proof, honest limits.

| Time | Screen | Say |
|---|---|---|
| 0:00 | Home page | "This is Pakka. It checks that a job offer email is real, shows which employers keep their joining dates, and pays candidates while they wait. It runs on Base Sepolia." |
| 0:20 | Home: the three statistics | "Infosys, Wipro and TCS postponed joining for more than ten thousand freshers. Tech Mahindra left a thousand graduates waiting nearly a year. And almost half the people who meet fake offers lose money. An offer letter is a promise with no teeth." |
| 0:50 | Click **Genuine offer** | "Every company mail server signs its emails. Pakka checks that signature: this one is genuine, and it has read the role, pay and joining date." |
| 1:05 | **Connect to record → Instant guest wallet → Record** | "One click records it onchain, with no crypto wallet and no seed phrase. Only a fingerprint, the company domain and the dates go public, never the letter." |
| 1:20 | **Share proof** page | "The candidate can share proof with a bank or their family without sending the letter." |
| 1:30 | Company role → **Employers** → verify Nimbus → lock a guarantee | "Now the employer. The company proves its domain with one signed email, then locks a joining guarantee: 1,500 dollars in stablecoins." |
| 1:50 | Candidate → **Accept** → **+1 month** | "The candidate accepts. Joining slips a month, and the stipend starts streaming, every second. Postponing doesn't stop it." |
| 2:10 | Company → **Revoke** | "If the company revokes, the candidate gets everything left in the guarantee." |
| 2:20 | New tab: BaseScan, the revoke transaction from `evidence/` | "This is a real transaction. You can open it yourself: the escrow contract paid this candidate 1,312 dollars and 24 cents when the company revoked." |
| 2:45 | Home → **Salary edited** | "Now the attacks. Someone edited the salary in a real offer: the signature no longer matches, so it's marked fake." |
| 3:00 | **Lookalike scam** | "This one is validly signed, but by tcs-onboarding, not tcs.com, and it asks for a deposit. Pakka flags every part of it." |
| 3:15 | Drop the genuine email again | "And the same email can't be recorded twice: Pakka shows the existing record instead." |
| 3:30 | `/activity`, then a company page and **Compare** | "Everything is read live from the contracts: every offer, delay and payout. Companies get a Promise Score, and students can compare employers before they accept." |
| 3:55 | GitHub: `evidence/` and the green CI run | "Every step of a full run is in the evidence folder with its transaction, and the tests run on every push." |
| 4:10 | README: Known limits | "What's not finished: one trusted key signs the email checks today; zkEmail moves that onchain next. And this is test money on a testnet." |
| 4:25 | Logo | "Pakka. Make every offer pakka." |

The captioned silent draft in [`pakka-demo.mp4`](pakka-demo.mp4) shows most of these screens in a different order; it still needs your voice-over and the BaseScan moment at 2:20. Record a backup take of the main flow in case the live one fails.

Record at 1280×800, browser zoom 110%, and do one dry run first so the guest wallets already have gas.

## Questions judges will ask

**Why does this need a blockchain?**
Three things a database can't promise. The escrow is held by code neither side controls, so the stipend pays out without the company's cooperation. The Promise Score can't be quietly edited or deleted, even if a large employer pressures the operator; review sites face exactly that pressure. And anyone can verify a recorded offer without trusting us.

**Why would a company lock up money?**
They get it all back if they onboard on time; the only cost is the guarantee being locked up for a few months. In return they get a "Pakka Verified" badge that wins candidates in a market where candidates hold several offers. Many accepted offers are dropped, and companies can ask candidates for an optional pledge. Go-to-market is placement cells: one college requiring escrowed offers brings in every company that recruits there.

**What if the company never adopts it?**
Candidates still get full value: verifying offers and building the Promise Score need nothing from the company. That's the cold-start answer.

**Can't someone fake the email?**
Not without the company's private DKIM key. Pakka requires the signature to match the From domain and cover the whole body, so changing one digit of the salary breaks it. A scammer can sign mail from their own lookalike domain, which is why Pakka also checks for lookalikes, free mailboxes and fee requests. And an offer sent from a hiring platform's own address, like Darwinbox or Workday, is shown as genuine but never counted toward any company's score, because the platform's signature doesn't say which employer used it.

**Do you trust your own verifier?**
Today, yes: one key signs attestations after checking DKIM, and it can be rotated. The roadmap moves the check onchain with zkEmail proofs so no one has to be trusted.

**Privacy?**
Emails are checked and discarded, never stored. Only a hash, the company domain and the dates go onchain. The AI read is optional and can be turned off.

**Is the candidate pledge legal?**
Courts in India limit penalty bonds on employees, so the pledge is optional and small, and it's refunded on joining. The product's center of gravity is protecting candidates.

**What's real vs demo?**
The DKIM verification is real and works on real emails from real domains. The contracts are deployed on Base Sepolia. The demo companies use a fictional `.demo` domain whose key only works inside Pakka, and the time machine only exists on the demo deployment.

## Submission checklist

- [ ] Web app deployed (Vercel), with `VERIFIER_PRIVATE_KEY`, `FAUCET_PRIVATE_KEY` and `NEARAI_API_KEY` set
- [ ] The deployer wallet has Base Sepolia ETH for the gas drip
- [ ] Demo video recorded (script above; a captioned draft is in `docs/pakka-demo.mp4`)
- [ ] Pitch deck: fill in the team name, members and demo link, then share it
- [ ] Repository public, README up to date
- [ ] Contract addresses in the submission form
- [ ] Teammate added to the team on Hack4Hack (2–4 members required)
