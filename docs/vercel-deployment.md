# Vercel Deployment Guide

This project is ready to deploy to Vercel as a real public portfolio site.

## Best deployment shape for this workspace

If you push the entire `New project` workspace to GitHub, set the Vercel **Root Directory** to:

```text
healora_web
```

If you create a separate GitHub repository just for this app, no special root directory is needed.

## Option 1: Deploy from GitHub

1. Push the project to GitHub.
2. In Vercel, choose **Add New Project**.
3. Import your GitHub repository.
4. If Vercel imports the full workspace repo, set **Root Directory** to `healora_web`.
5. Confirm the framework is detected as **Next.js**.
6. Add environment variables if needed.
7. Click **Deploy**.

## Option 2: Deploy from the Vercel CLI

From the app directory:

```bash
cd healora_web
npm i -g vercel
vercel
```

From the workspace root:

```bash
npm i -g vercel
vercel --cwd healora_web
```

## Environment variables

For the current scaffold, the app can build and deploy without a live database because the visible routes are static content-first surfaces.

Recommended variables for the first public deployment:

```text
NEXT_PUBLIC_APP_URL=https://your-project-name.vercel.app
NEXT_PUBLIC_DEFAULT_COUNTRY=IN
```

Optional for later backend work:

```text
DATABASE_URL=...
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
OPENAI_API_KEY=...
```

## Post-deploy QA

After Vercel gives you a live URL, run the Playwright suite against it:

PowerShell:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://your-project-name.vercel.app"
npm run test:e2e
```

Bash:

```bash
PLAYWRIGHT_BASE_URL=https://your-project-name.vercel.app npm run test:e2e
```

## Suggested publish checklist

1. Verify `/`, `/app/welcome`, `/app/onboarding/goals`, `/clinic/queue`, and `/admin/users`.
2. Run `npm run test:e2e`.
3. Save Playwright report screenshots for your portfolio.
4. Add the live URL to your GitHub README and portfolio description.

## Notes for this repo

- Production build already succeeds with `npm run build`.
- Playwright smoke and regression coverage already passes locally in Chromium.
- The current app is best presented as a production-style healthcare platform scaffold with real route coverage and automation, not as a finished regulated product.

