# Database Migration Plan

## Goal

Ship the schema in stages so the product can move from onboarding to care operations without big rewrites.

## Phase 1: Identity and Access

Create:

- `users`
- `patient_profiles`
- `country_profiles`
- `feature_flags`

Why first:

- the web app cannot branch correctly without user identity and country mode.

## Phase 2: Intake and Consent

Create:

- `consents`
- `eligibility_results`
- `intakes`
- `intake_answers`
- `uploaded_files`

Why second:

- onboarding and intake are the first live patient workflow.

## Phase 3: Clinical Review

Create:

- `conditions`
- `medications`
- `allergies`
- `clinician_reviews`
- `encounters`
- `prescriptions`

Why third:

- once clinicians begin reviewing patients, the app needs durable medical workflow entities.

## Phase 4: Fulfillment and Follow-up

Create:

- `orders`
- `refill_requests`
- `adverse_events`
- `messages`
- `support_tickets`

Why fourth:

- these power the longitudinal experience after the first consult.

## Phase 5: AI and Audit

Create:

- `ai_runs`
- `ai_risk_flags`
- `audit_logs`

Why fifth:

- AI and audit need to connect to the core product entities, so they fit best after the base workflows exist.

## Safe Rollout Notes

- add nullable columns first when extending active tables,
- keep enum additions backward compatible,
- version intake forms rather than mutating old answers in place,
- never delete clinical records for convenience migrations,
- re-run AI evals when schema changes affect prompt inputs.
