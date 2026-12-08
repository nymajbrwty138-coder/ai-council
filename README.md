# AI Council

One question. Six minds. One auditable answer.

AI Council convenes six roles — Strategist, Analyst, Operator, Creator, Ethicist, and Engineer — to debate a decision, vote with confidence, and write a brief that keeps the dissent.

## What this repository contains

- A working web app with a marketing page and five product screens.
- A deterministic mock provider. No API keys are required and none are stored.
- Product notes in [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md) and [docs/SCREENS.md](docs/SCREENS.md).

## Run

```bash
npm install
npm run dev
```

The dev server listens on port 8080.

## Privacy

- No analytics.
- No third-party model calls.
- Created API keys stay in browser memory and are shown only once.
- Do not commit secrets. See `.gitignore`.

## License

MIT
