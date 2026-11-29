# Pakka design

## The idea behind the look

*Pakka* is Hindi for "solid, confirmed, for sure". The whole interface is built around one object: an **official rubber stamp** on paper. A verified offer gets stamped; a fake one doesn't. Everything else stays quiet so the stamp means something.

## Theme

- **Light first**, warm paper background, like an offer letter. Dark mode is supported through the same tokens.
- **One accent: orange** (`--accent`: #d9480f light, #ff7a2f dark). Used once per screen, for the main action (Choose .eml file, Record, Lock guarantee). Never for decoration.
- **Other strong actions use ink** (`.btn-ink`, dark on light): the header's Connect button, secondary share buttons. Everything else is a ghost button.
- **Verdict colors are not accents.** Green = verified / paid, amber = delayed / warning, red = fake / revoked. They only ever describe a state, never a button.
- The **stamp** (green double border, slightly rotated) appears only on verified things: a verified email, a recorded offer, the proof page.

## Type

- **Space Grotesk** for headings and big numbers: confident, a little official.
- **Inter** for everything else: plain and readable at small sizes on cheap phones.
- Numbers use tabular figures so streaming money doesn't jitter.

## Tokens (apps/web/src/app/globals.css)

`--paper`, `--card`, `--sunk`, `--ink`, `--muted`, `--line`, `--accent`, `--accent-soft`, `--verified(-soft)`, `--warn(-soft)`, `--danger(-soft)`. Add a token here before using a new color anywhere.

## Rules

1. Plain words over crypto words: "record", "guarantee", "wallet", never "mint", "attest" or "gas" in the main flow.
2. Every verdict says what was checked and what wasn't ("We prove who sent it; check the company itself too").
3. Phone first: 390px wide with no sideways scroll; tap targets at least 40px.
4. Demo mode is always labelled as demo (test money, fictional `.demo` companies).
5. Restraint beats flash: no gradients, no glow, no stock illustrations.
