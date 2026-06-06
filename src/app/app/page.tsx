import { PageScaffold } from "@/components/page-scaffold";

export default function PatientSurfaceHomePage() {
  return (
    <PageScaffold
      surface="patient"
      title="Patient Surface"
      route="/app"
      summary="This surface holds onboarding, intake, dashboard, refills, records, and support."
      actions={["Open welcome", "Resume intake", "Go to dashboard"]}
      sections={[
        {
          title: "Main modules",
          items: [
            "Onboarding and eligibility",
            "Full medical intake",
            "Consent and payment",
            "Dashboard, prescriptions, records, and follow-up"
          ]
        }
      ]}
    />
  );
}
