import Link from "next/link";
import type { Route } from "next";

import { AppShell } from "@/components/app-shell";

const journeys: ReadonlyArray<{
  title: string;
  badge: string;
  body: string;
  bullets: readonly string[];
  primary: string;
  href: Route;
}> = [
  {
    title: "India care path",
    badge: "Clinical care unlocked",
    body: "For people in supported Indian states who want a Medvi-style funnel: assessment, structured intake, clinician review, and ongoing follow-up.",
    bullets: [
      "Eligibility screening before payment",
      "Clinician review with AI-assisted summaries",
      "Prescription and refill workflow when appropriate"
    ],
    primary: "Continue to goals",
    href: "/app/onboarding/goals"
  },
  {
    title: "Global wellness path",
    badge: "Available everywhere",
    body: "For people outside supported care markets who still want health education, records, and progress tracking.",
    bullets: [
      "Guided onboarding and goal capture",
      "AI-powered education and habit support",
      "Country-aware waitlist for future care access"
    ],
    primary: "Explore wellness mode",
    href: "/app/onboarding/goals"
  }
];

const prepList = [
  "Your current goal and how urgent it feels",
  "Recent medications, supplements, and allergies",
  "Any lab reports or prescriptions you want to upload later",
  "A quiet 10 minutes to complete the first onboarding step"
];

export default function PatientWelcomePage() {
  return (
    <AppShell
      surface="patient"
      title="Welcome to Healora"
      subtitle="Start with the version of care that is actually available to you, then move into a short assessment flow designed to qualify and route you safely."
    >
      <section className="patient-banner-card patient-banner-card-wide">
        <div className="patient-banner-copy">
          <span className="patient-kicker">Before the assessment</span>
          <h2>We separate wellness access from regulated care on purpose.</h2>
          <p>
            That keeps the product honest. You can still begin your profile, capture your
            goals, and move forward today, but the app will only unlock clinician-led care
            where it is supported.
          </p>
        </div>

        <div className="patient-banner-pills">
          <span className="patient-status-pill patient-status-pill-strong">
            India: care + wellness
          </span>
          <span className="patient-status-pill">Other countries: wellness mode</span>
          <span className="patient-status-pill">Emergency care is never handled here</span>
        </div>
      </section>

      <section className="patient-path-grid patient-banner-card-wide">
        {journeys.map((journey) => (
          <article key={journey.title} className="patient-path-card">
            <span className="patient-path-badge">{journey.badge}</span>
            <h2>{journey.title}</h2>
            <p>{journey.body}</p>

            <ul className="patient-check-list">
              {journey.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="patient-path-actions">
              <Link href={journey.href} className="hero-primary-button">
                {journey.primary}
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="patient-prep-card">
        <div className="patient-prep-block">
          <span className="patient-kicker">What to prepare</span>
          <ul className="patient-check-list">
            {prepList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="patient-prep-block">
          <span className="patient-kicker">What happens next</span>
          <div className="patient-step-list">
            <div className="patient-step-row">
              <span className="patient-step-index">01</span>
              <div>
                <strong>Tell us your goals</strong>
                <p>Choose the outcome you want and fill in your basic profile details.</p>
              </div>
            </div>
            <div className="patient-step-row">
              <span className="patient-step-index">02</span>
              <div>
                <strong>Run eligibility</strong>
                <p>The app checks whether you should enter wellness mode or care review.</p>
              </div>
            </div>
            <div className="patient-step-row">
              <span className="patient-step-index">03</span>
              <div>
                <strong>Complete your intake</strong>
                <p>
                  If you continue, we will collect the medical context needed for safe
                  clinician review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
