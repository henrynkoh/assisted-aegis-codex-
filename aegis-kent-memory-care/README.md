# Aegis Living Kent Memory Care App

A standalone Next.js app for families, operators, and investors who want one place to review:

- Aegis Living Kent community profile and contact details
- Pricing and reputation context
- Acquisition vs. ground-up startup cost ranges (ZIP 98092 context)
- Annual operating cost framework for a ~48-bed memory care model
- Interactive pro forma calculator (rate, occupancy, OpEx, valuation)

## Project Structure

- `src/app/page.tsx` – main intelligence dashboard
- `src/components/ProformaCalculator.tsx` – interactive model
- `docs/USER_MANUAL.md` – user manual
- `docs/TUTORIAL.md` – step-by-step tutorial
- `QUICKSTART.md` – 5-minute setup guide
- `marketing/` – ready-to-use channel-specific ad/content copy

## Local Development

```bash
cd aegis-kent-memory-care
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npm run build
```

## Disclaimer

This app is an educational planning tool and not legal, financial, medical, or licensing advice. Validate assumptions with local professionals.
