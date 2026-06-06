import Link from "next/link";

import { AppShell } from "@/components/app-shell";

const dashboardHighlights = [
  {
    label: "Current status",
    title: "Eligibility cleared, intake ready for clinician review",
    body: "The patient dashboard should make care progress obvious without forcing users to open multiple screens."
  },
  {
    label: "Next best action",
    title: "Upload lab report and confirm contact details",
    body: "This is where the experience starts to feel like a managed program instead of a one-time form."
  }
];

const dashboardCards = [
  {
    eyebrow: "Care progress",
    title: "Program timeline",
    items: [
      "Assessment completed",
      "Eligibility routed",
      "Intake in progress",
      "Clinician review pending"
    ]
  },
  {
    eyebrow: "Prescriptions",
    title: "Medication and refill status",
    items: [
      "Prescription issued date",
      "Refill window",
      "Safety check reminders",
      "Doctor messaging shortcut"
    ]
  },
  {
    eyebrow: "Orders",
    title: "Delivery and pharmacy tracking",
    items: [
      "Order accepted",
      "Processing and shipment",
      "Expected delivery",
      "Order issue support"
    ]
  },
  {
    eyebrow: "Support",
    title: "Help, records, and follow-ups",
    items: [
      "Support inbox",
      "Uploaded reports",
      "Consult notes",
      "Upcoming tasks"
    ]
  }
];

export default function DashboardPage() {
  return (
    <AppShell
      surface="patient"
      title="Your care dashboard"
      subtitle="This is the patient command center after assessment and intake: one place for status, support, prescriptions, records, and refill actions."
    >
      <section className="dashboard-hero-card dashboard-hero-card-wide">
        <div className="dashboard-hero-copy">
          <span className="patient-kicker">Command center</span>
          <h2>Make the next step impossible to miss.</h2>
          <p>
            A Medvi-like product works because the dashboard keeps momentum alive after
            the qualification funnel. The user should always know what to do next.
          </p>
        </div>

        <div className="dashboard-action-stack">
          <Link href="/app/intake/about-you" className="hero-primary-button">
            Continue intake
          </Link>
          <Link href="/app/messages" className="hero-ghost-button">
            Open support
          </Link>
        </div>
      </section>

      {dashboardHighlights.map((item) => (
        <section key={item.label} className="dashboard-highlight-card">
          <span>{item.label}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </section>
      ))}

      {dashboardCards.map((card) => (
        <section key={card.title} className="dashboard-module-card">
          <span>{card.eyebrow}</span>
          <h3>{card.title}</h3>
          <ul className="scaffold-detail-list">
            {card.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </AppShell>
  );
}
