# Project Structure

## Top Level

- `src/app` contains all route files.
- `src/components` contains shared UI scaffolds.
- `src/lib` contains navigation and app configuration.
- `prisma` contains schema and SQL migration files.
- `docs` contains delivery-facing technical docs.

## Route Strategy

- `src/app/page.tsx` is the landing page.
- `src/app/(public)` contains public informational routes.
- `src/app/app` contains patient-facing routes.
- `src/app/clinic` contains clinician-facing routes.
- `src/app/admin` contains admin-facing routes.

## Why Separate Surfaces

This product has different trust, permission, and workflow requirements:

- public pages are for conversion and education,
- patient pages are for onboarding and care operations,
- clinician pages are for regulated decision-making,
- admin pages are for support, compliance, and audit.

Keeping the surfaces separate early avoids role confusion later.
