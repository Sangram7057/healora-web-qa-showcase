import type { Route } from "next";

export type Surface = "public" | "patient" | "clinician" | "admin";

export type NavItem = {
  href: Route;
  label: string;
};

export const surfaceMeta: Record<
  Surface,
  {
    label: string;
    accent: string;
    description: string;
    stance: string;
    signals: string[];
  }
> = {
  public: {
    label: "Public",
    accent: "var(--accent-public)",
    description: "Acquisition, trust, pricing, and country availability.",
    stance: "Assessment-led acquisition",
    signals: ["Trust-building story", "Fast qualification", "Country-aware access"]
  },
  patient: {
    label: "Patient",
    accent: "var(--accent-patient)",
    description: "Onboarding, intake, dashboard, refill, and support.",
    stance: "Calm front door into care",
    signals: ["Short entry flow", "Clinician review path", "Refill-ready dashboard"]
  },
  clinician: {
    label: "Clinician",
    accent: "var(--accent-clinician)",
    description: "Review queues, encounters, prescribing, and follow-up.",
    stance: "Fast queue, clear judgment",
    signals: ["Risk visibility", "Structured review", "Follow-up control"]
  },
  admin: {
    label: "Admin",
    accent: "var(--accent-admin)",
    description: "Operations, incidents, content, feature flags, and audit.",
    stance: "Operations and audit clarity",
    signals: ["Incident tracking", "Content control", "Audit-ready history"]
  }
};

export const navigation = {
  public: [
    { href: "/", label: "Home" },
    { href: "/check-availability", label: "Availability" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/eligibility", label: "Eligibility" }
  ],
  patient: [
    { href: "/app/welcome", label: "Welcome" },
    { href: "/app/eligibility", label: "Eligibility" },
    { href: "/app/intake/about-you", label: "Intake" },
    { href: "/app/dashboard", label: "Dashboard" },
    { href: "/app/refill", label: "Refill" }
  ],
  clinician: [
    { href: "/clinic/queue", label: "Queue" },
    { href: "/clinic/followups", label: "Follow-ups" }
  ],
  admin: [
    { href: "/admin/users", label: "Users" },
    { href: "/admin/consults", label: "Consults" },
    { href: "/admin/incidents", label: "Incidents" },
    { href: "/admin/audit", label: "Audit" }
  ]
} satisfies Record<Surface, NavItem[]>;

export const patientIntakeSteps = [
  "About you",
  "Medical history",
  "Medications",
  "Lifestyle",
  "Uploads",
  "Review"
];
