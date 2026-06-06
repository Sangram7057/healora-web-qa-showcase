# QA Automation Showcase

This project now includes a Playwright + TypeScript end-to-end suite that treats Healora like a real product surface rather than a throwaway demo.

## Coverage in the current suite

- Public landing page renders and routes the visitor into the patient assessment flow
- Public navigation exposes patient, clinician, and admin entry points
- Patient onboarding moves from welcome to goals to eligibility to intake
- Patient surface navigation reaches the dashboard after intake
- Clinician queue renders the expected route, actions, and navigation
- Admin login and user operations surfaces render the expected controls

## Why this is portfolio-ready

- It shows test design across multiple product surfaces, not just one page
- It uses page objects and reusable assertions instead of only raw selectors in specs
- It can run both locally and against a deployed Vercel URL
- It mirrors how a QA engineer would start automation on a real early-stage product

## Suggested portfolio framing

Use this project to explain:

1. You built automation around a production-style Next.js healthcare platform.
2. You prioritized high-value routes across public, patient, clinician, and admin surfaces.
3. You made the suite deployment-aware, so the same tests can validate a live environment.
4. You structured the code to scale into auth, API validation, and CI quality gates later.

## Good next expansions

- Add authenticated flows once the app has real session management
- Add API assertions around eligibility and intake submission
- Add visual snapshots for the onboarding and dashboard routes
- Add preview-deployment checks in CI before merges

