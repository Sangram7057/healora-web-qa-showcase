# GitHub Publish Guide

This folder is ready to become its own clean GitHub repository.

## Suggested repository names

- `healora-web`
- `healora-web-qa-showcase`
- `playwright-healthcare-qa-portfolio`

## Suggested GitHub description

Production-style healthcare web app scaffold built with Next.js, TypeScript, Prisma, and Playwright end-to-end automation across public, patient, clinician, and admin flows.

## Suggested GitHub topics

```text
nextjs
typescript
playwright
qa-automation
end-to-end-testing
healthcare
prisma
vercel
portfolio-project
```

## Local repository setup

If the folder has already been initialized as a standalone Git repository, you only need to add your remote and push.

From inside `healora_web`:

```bash
git remote add origin https://github.com/YOUR_USERNAME/healora-web.git
git add .
git commit -m "Initial commit"
git push -u origin main
```

## If you want to publish from a brand new folder elsewhere

```bash
git clone https://github.com/YOUR_USERNAME/healora-web.git
```

Then copy the project contents in and push normally.

## Before making it public

1. Confirm there is no `.env.local` file in the repo.
2. Confirm `node_modules`, `.next`, `playwright-report`, and `test-results` are excluded.
3. Confirm the README is the version you want as your portfolio landing page.
4. Deploy to Vercel and add the live URL to the README.
5. Run the Playwright suite against the live URL.

## Good files to highlight in the repo

- `README.md`
- `playwright.config.ts`
- `tests/e2e/*`
- `docs/qa-automation-showcase.md`
- `docs/portfolio-copy.md`

