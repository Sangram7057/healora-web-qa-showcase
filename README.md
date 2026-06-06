# Healora Web

Healora Web is a production-style healthcare platform scaffold built with `Next.js`, `TypeScript`, and `Prisma`, with Playwright end-to-end automation covering public, patient, clinician, and admin journeys.

It is designed as a realistic portfolio project for product QA and frontend test automation work: a live-style app surface, multi-route user flows, CI-ready checks, and deployment-aware Playwright coverage.

## Highlights

- Public acquisition experience with category-driven entry points
- Patient onboarding, eligibility, intake, and dashboard routes
- Clinician and admin operational surfaces
- Playwright smoke and regression coverage with reusable page objects
- GitHub Actions workflow for automated browser testing
- Vercel-ready deployment and live-environment verification

## Stack

- `Next.js` app router
- `TypeScript`
- `PostgreSQL`
- `Prisma`
- `Razorpay` for India payments
- structured AI services behind backend APIs

## Project Shape

```txt
healora_web/
  docs/
  prisma/
  src/
    app/
    components/
    lib/
  .env.example
  next.config.ts
  package.json
  tsconfig.json
```

## Surfaces

- `/` public landing page
- `/app/*` patient experience
- `/clinic/*` clinician workflow
- `/admin/*` admin and compliance

## QA Coverage

The included Playwright suite validates:

- homepage-to-onboarding routing
- patient welcome, goals, eligibility, intake, and dashboard flow
- clinician queue and follow-up navigation
- admin login and user operations discovery

## Quick Start

1. Copy `.env.example` to `.env.local`
2. Run `npm install`
3. Run `npx prisma generate`
4. Run `npx prisma migrate dev`
5. Run `npm run dev`

## QA Automation

This repo now includes a Playwright suite for portfolio-ready smoke and regression coverage across the public, patient, clinician, and admin surfaces.

### E2E commands

```bash
npx playwright install chromium
npm run test:e2e
npm run test:e2e:smoke
npm run test:e2e:regression
npm run test:e2e:headed
```

### Test a live deployment

Deploy the app to Vercel, then point Playwright at the public URL instead of the local dev server.

PowerShell:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://your-healora-app.vercel.app"
npm run test:e2e
```

Bash:

```bash
PLAYWRIGHT_BASE_URL=https://your-healora-app.vercel.app npm run test:e2e
```

See [QA automation showcase](./docs/qa-automation-showcase.md) for the coverage map and portfolio talking points.

## Deployment

This app is ready to deploy to Vercel as a standalone GitHub repository.

- GitHub/Vercel publish guide: [docs/github-publish.md](./docs/github-publish.md)
- Vercel setup guide: [docs/vercel-deployment.md](./docs/vercel-deployment.md)

## Included Docs

- [Project structure](./docs/project-structure.md)
- [API contract](./docs/api-contract.md)
- [Database migration plan](./docs/database-migration-plan.md)
- [GitHub publish guide](./docs/github-publish.md)
- [QA automation showcase](./docs/qa-automation-showcase.md)
- [Vercel deployment guide](./docs/vercel-deployment.md)
- [Portfolio copy](./docs/portfolio-copy.md)

## What This Scaffold Is

This is not a finished medical app. It is a build-ready starting point with:

- route scaffolds,
- database schema,
- initial migration SQL,
- middleware boundaries,
- surface-specific navigation,
- placeholder page content that maps each screen to its intended backend behavior.

## What To Build Next

1. real authentication and session management
2. form state and validation
3. file upload pipeline
4. payment integration
5. clinician review actions
6. audit logging middleware
7. AI service endpoints
