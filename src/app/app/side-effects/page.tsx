import { PageScaffold } from "@/components/page-scaffold";

export default function SideEffectsPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Side Effects"
      route="/app/side-effects"
      summary="This route is a safety surface, not just a support form."
      actions={["Report symptoms", "Upload proof", "Trigger urgent escalation if needed"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Symptom type",
            "Severity",
            "Onset date",
            "Current medication context",
            "Photos or reports"
          ]
        },
        {
          title: "Urgent logic",
          items: [
            "Show emergency guidance for high-risk responses.",
            "Bypass generic support messaging.",
            "Create an adverse event record and notify the care team."
          ]
        }
      ]}
    />
  );
}
