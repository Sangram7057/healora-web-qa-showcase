import Link from "next/link";

import { SiteHeader } from "@/components/site-header";

const careCategories = [
  {
    slug: "weight-care",
    title: "Weight Care",
    description: "Assessment-led support for routines, treatment context, and long-term follow-up.",
    theme: "sage",
    eyebrow: "Structured weight support",
    headline: "Weight care, designed around steady progress.",
    accent: "steady progress.",
    featureTitle: "Benefits that make a difference",
    benefits: [
      "nutrition-aware onboarding",
      "sustainable routine changes",
      "doctor-reviewed pathways",
      "clear next steps and follow-up",
      "one dashboard for ongoing care"
    ],
    body:
      "This path is built to feel calm and actionable: a short first step, a more guided intake only when needed, and continuity after the initial decision.",
    ctaLabel: "Start weight assessment",
    ctaHref: "/app/onboarding/goals"
  },
  {
    slug: "metabolic-health",
    title: "Metabolic Health",
    description: "Programs focused on energy, markers, and sustainable behavior change.",
    theme: "mist",
    eyebrow: "Metabolic nutrition",
    headline: "Fuel your transformation, protect your progress.",
    accent: "Fuel",
    featureTitle: "Meal prep made simple",
    benefits: [
      "marker-aware support pathways",
      "energy and appetite tracking",
      "weekly habit consistency",
      "nutrition context that supports progress",
      "designed for long-term follow-through"
    ],
    body:
      "The metabolic page should feel sharper and more optimistic, while still grounding the user in structured digital care instead of generic coaching language.",
    ctaLabel: "Start metabolic assessment",
    ctaHref: "/app/eligibility"
  },
  {
    slug: "mens-care",
    title: "Men's Care",
    description: "Private digital care journeys with guided onboarding and doctor review.",
    theme: "sand",
    eyebrow: "Care for energy, hormones, and performance",
    headline: "Men's healthcare, built for men who expect more.",
    accent: "expect more.",
    featureTitle: "Benefits that make a difference",
    benefits: [
      "physical performance support",
      "hormone-aware guidance",
      "energy and focus tracking",
      "private online onboarding",
      "fast, discreet follow-up experience"
    ],
    body:
      "This section should feel discreet, elevated, and direct. The layout below the hero is meant to mirror that confidence while staying easy to scan.",
    ctaLabel: "Open men's care path",
    ctaHref: "/app/welcome"
  },
  {
    slug: "womens-care",
    title: "Women's Care",
    description: "Goal-based support designed around hormones, symptoms, and daily life.",
    theme: "rose",
    eyebrow: "Hormonal wellness and daily balance",
    headline: "Women's care, shaped to support real routines.",
    accent: "real routines.",
    featureTitle: "Support that stays with you",
    benefits: [
      "cycle and symptom-aware journeys",
      "goal-based digital guidance",
      "follow-up that feels organized",
      "records and support in one place",
      "designed for calmer decision-making"
    ],
    body:
      "The women's care section carries a softer tone, but the product logic stays just as strong: assessment first, clarity next, and support that continues after signup.",
    ctaLabel: "Open women's care path",
    ctaHref: "/app/welcome"
  }
] as const;

const trustSignals = [
  "doctor-led care paths",
  "100% online onboarding",
  "clear pricing structure",
  "shipped support where available",
  "built for follow-up"
];

function renderHeadline(category: (typeof careCategories)[number]) {
  if (category.slug === "metabolic-health") {
    return (
      <h2 className="care-scroll-headline">
        <span className="care-scroll-accent">Fuel</span> your transformation, protect your
        progress.
      </h2>
    );
  }

  if (category.slug === "mens-care") {
    return (
      <h2 className="care-scroll-headline">
        Men&apos;s healthcare, built for men who <span className="care-scroll-accent">expect more.</span>
      </h2>
    );
  }

  if (category.slug === "womens-care") {
    return (
      <h2 className="care-scroll-headline">
        Women&apos;s care, shaped to support <span className="care-scroll-accent">real routines.</span>
      </h2>
    );
  }

  return (
    <h2 className="care-scroll-headline">
      Weight care, designed around <span className="care-scroll-accent">steady progress.</span>
    </h2>
  );
}

export default function HomePage() {
  return (
    <main className="med-style-home">
      <section className="med-hero">
        <div className="page-frame med-hero-frame">
          <SiteHeader variant="hero" />

          <div className="med-hero-copy">
            <span className="med-proof-line">
              Built for care journeys that need clarity, speed, and follow-through
            </span>

            <h1>
              Digital care,
              <br />
              <span>shaped for real routines.</span>
            </h1>

            <p>
              Healora brings modern health journeys online with a calmer, warmer visual
              language. Start with a short assessment, move into guided review, and stay
              connected through one dashboard built for everyday use.
            </p>

            <div className="med-hero-actions">
              <Link href="/app/onboarding/goals" className="med-primary-cta">
                Start your assessment
              </Link>
              <Link href="/how-it-works" className="med-secondary-cta">
                How it works
              </Link>
            </div>
          </div>

          <div className="med-brand-shadow" aria-hidden="true">
            HEALORA
          </div>

          <div className="med-category-row">
            {careCategories.map((category) => (
              <Link key={category.slug} href={`#${category.slug}`} className="med-category-card">
                <div className={`med-category-art med-category-art-${category.theme}`}>
                  <div className="art-orb art-orb-main" />
                  <div className="art-orb art-orb-small" />
                  <div className="art-block" />
                </div>

                <div className="med-category-body">
                  <div>
                    <h2>{category.title}</h2>
                    <p>{category.description}</p>
                  </div>
                  <span className="med-card-link">Explore</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="med-trust-strip">
        <div className="page-frame med-trust-row">
          {trustSignals.map((signal) => (
            <div key={signal} className="med-trust-item">
              <span className="med-trust-icon" />
              <strong>{signal}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="page-frame care-scroll-shell">
        {careCategories.map((category) => (
          <article
            key={category.slug}
            id={category.slug}
            className={`care-scroll-section care-scroll-section-${category.theme}`}
          >
            <div className="care-scroll-grid">
              <div className="care-scroll-left">
                <div className={`care-scroll-visual care-scroll-visual-${category.theme}`}>
                  <div className="care-visual-orb care-visual-orb-large" />
                  <div className="care-visual-orb care-visual-orb-small" />
                  <div className="care-visual-product" />
                </div>

                <div className="care-scroll-benefits">
                  <h3>{category.featureTitle}</h3>
                  <ul className="care-scroll-benefit-list">
                    {category.benefits.map((item) => (
                      <li key={`${category.slug}-${item}`}>
                        <span className="care-scroll-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="care-scroll-right">
                <span className="care-scroll-kicker">{category.eyebrow}</span>
                {renderHeadline(category)}
                <p className="care-scroll-copy">{category.body}</p>

                <div className="care-scroll-support-grid">
                  <div className={`care-support-card care-support-card-${category.theme}`}>
                    <div className="care-support-avatar care-support-avatar-left" />
                    <span className="care-support-label">Guided support</span>
                  </div>
                  <div className={`care-support-card care-support-card-${category.theme}`}>
                    <div className="care-support-avatar care-support-avatar-right" />
                    <span className="care-support-label">Real-life follow-through</span>
                  </div>
                </div>

                <div className="care-scroll-actions">
                  <Link href={category.ctaHref} className="med-primary-cta">
                    {category.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="page-frame med-story-grid">
        <article className="med-story-panel med-story-panel-light">
          <span className="med-section-kicker">Why this feels different</span>
          <h2>Same strong conversion flow, softer and more premium front-end identity.</h2>
          <p>
            The structure stays close to the best telehealth funnels: big statement, fast
            trust cues, obvious entry points, and category-based routing. The brand
            language is still Healora&apos;s own.
          </p>
        </article>

        <article className="med-story-panel med-story-panel-dark">
          <span className="med-section-kicker med-section-kicker-dark">What comes next</span>
          <ul className="med-story-list">
            <li>Carry the same visual language into onboarding, pricing, and dashboard screens.</li>
            <li>Keep the doctor-in-the-loop story clear without making the product feel clinical.</li>
            <li>Use each lower section as a soft bridge into the real product journey.</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
