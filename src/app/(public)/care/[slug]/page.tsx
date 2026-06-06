import Link from "next/link";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/app-shell";

const carePages = {
  "weight-care": {
    title: "Weight Care",
    summary:
      "Assessment-led support for sustainable weight management, guided habits, and clinician review where available.",
    focusAreas: [
      "Goal-based onboarding",
      "Eligibility-aware routing",
      "Medication and nutrition context",
      "Dashboard-led follow-up",
    ],
  },
  "metabolic-health": {
    title: "Metabolic Health",
    summary:
      "Programs structured around energy, markers, appetite patterns, and long-term routine change.",
    focusAreas: [
      "Lifestyle and symptom capture",
      "Metabolic risk review",
      "Structured patient education",
      "Longitudinal dashboard support",
    ],
  },
  "mens-care": {
    title: "Men's Care",
    summary:
      "Private care journeys for performance, hormone-aware concerns, and discreet follow-up planning.",
    focusAreas: [
      "Discreet intake flow",
      "Symptom-aware review",
      "Follow-up task tracking",
      "Patient messaging and records",
    ],
  },
  "womens-care": {
    title: "Women's Care",
    summary:
      "Digital care designed around daily routines, hormone-aware symptom patterns, and ongoing continuity.",
    focusAreas: [
      "Cycle and symptom history",
      "Care-path qualification",
      "Structured digital follow-up",
      "Country-aware access planning",
    ],
  },
} as const;

type CareSlug = keyof typeof carePages;

export function generateStaticParams() {
  return Object.keys(carePages).map((slug) => ({ slug }));
}

export default async function CarePathPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const carePage = carePages[slug as CareSlug];

  if (!carePage) {
    notFound();
  }

  return (
    <AppShell
      surface="public"
      title={carePage.title}
      subtitle={carePage.summary}
    >
      <section className="scaffold-story-card scaffold-story-card-wide">
        <div className="scaffold-story-topline">
          <span className="route-chip">{`/care/${slug}`}</span>
          <span className="scaffold-mode-pill">Condition-aware digital care</span>
        </div>
        <h2>How this path should feel</h2>
        <p className="scaffold-story-copy">
          Each care path should make the user feel guided from first assessment through
          follow-up, with language and next steps that match the health goal they chose.
        </p>

        <div className="scaffold-action-row">
          <Link href="/app/welcome" className="hero-primary-button">
            Start onboarding
          </Link>
          <Link href="/" className="hero-ghost-button">
            Back to home
          </Link>
        </div>
      </section>

      <section className="scaffold-story-card">
        <span className="scaffold-section-kicker">Focus areas</span>
        <h3>What the product needs to support</h3>
        <ul className="scaffold-detail-list">
          {carePage.focusAreas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}
