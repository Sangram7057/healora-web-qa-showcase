import { PageScaffold } from "@/components/page-scaffold";

export default function IntakeMedicalHistoryPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Intake: Medical History"
      route="/app/intake/medical-history"
      summary="This section collects diagnoses, surgeries, symptoms, allergies, and family history."
      actions={["Save draft", "Mark red flags", "Continue to medications"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Past diagnoses",
            "Surgical history",
            "Family history",
            "Current symptoms",
            "Known allergies"
          ]
        },
        {
          title: "Guardrails",
          items: [
            "Require answers for high-risk screening questions.",
            "Record structured allergy and symptom severity data.",
            "Trigger urgent routing if red-flag symptoms appear."
          ]
        }
      ]}
    />
  );
}
