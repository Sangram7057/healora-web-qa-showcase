# API Contract

This contract keeps the frontend and backend aligned while the UI is still being built.

## Auth

- `POST /auth/send-otp`
- `POST /auth/verify-otp`
- `POST /auth/logout`
- `GET /auth/me`

## Availability

- `POST /availability/check`

Example request:

```json
{
  "country": "IN",
  "state": "KA",
  "age": 29,
  "goal": "weight-management"
}
```

Example response:

```json
{
  "serviceMode": "INDIA_CLINICAL_ENABLED",
  "careEligible": true,
  "reason": "clinical_program_open"
}
```

## Patient

- `GET /patient/profile`
- `POST /patient/profile`

## Eligibility

- `POST /eligibility/run`

## Intakes

- `POST /intakes`
- `GET /intakes/:id`
- `PUT /intakes/:id/sections/about-you`
- `PUT /intakes/:id/sections/medical-history`
- `PUT /intakes/:id/sections/medications`
- `PUT /intakes/:id/sections/lifestyle`
- `POST /intakes/:id/files`
- `POST /intakes/:id/submit`

## Files

- `POST /files/upload`
- `GET /records`
- `GET /records/:id/download`

## Consents

- `POST /consents`
- `GET /consents`

## Payments

- `POST /payments/create-order`
- `POST /payments/webhook`
- `GET /payments/:id/status`

## Dashboard

- `GET /dashboard/summary`

## Messages

- `GET /messages/threads`
- `GET /messages/threads/:threadId`
- `POST /messages/threads/:threadId`

## Prescriptions and Orders

- `GET /prescriptions/:id`
- `POST /orders`
- `GET /orders`
- `GET /orders/:id`

## Refill and Safety

- `POST /refills`
- `POST /adverse-events`
- `GET /adverse-events/:id`

## Clinician

- `GET /clinic/queue`
- `GET /clinic/patients/:patientId`
- `POST /clinic/reviews`
- `POST /clinic/encounters`
- `PUT /clinic/encounters/:id`
- `POST /clinic/prescriptions`
- `GET /clinic/followups`

## Admin

- `GET /admin/users`
- `GET /admin/consults`
- `GET /admin/orders`
- `GET /admin/incidents`
- `GET /admin/content`
- `GET /admin/audit`
- `GET /admin/feature-flags`
- `PATCH /admin/feature-flags/:id`

## AI

- `POST /ai/intake-summary`
- `POST /ai/risk-flags`
- `POST /ai/support-draft`
- `POST /ai/faq-answer`

Example structured AI response:

```json
{
  "summary": "Patient seeking weight management support with prior metformin use.",
  "missingInfo": ["Recent HbA1c"],
  "riskFlags": [
    {
      "code": "pregnancy_risk",
      "severity": "HIGH"
    }
  ],
  "urgency": "REVIEW_REQUIRED",
  "recommendedAction": "clinician_review"
}
```
