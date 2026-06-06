import { PageScaffold } from "@/components/page-scaffold";

export default function RefillPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Refill Request"
      route="/app/refill"
      summary="The refill form should update symptoms, adherence, and side effects before a clinician reviews it."
      actions={["Submit refill", "Update progress", "Escalate issue if flagged"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Symptom update",
            "Side-effect check",
            "Adherence check",
            "Weight or progress update",
            "New medications since last consult"
          ]
        },
        {
          title: "Rules",
          items: [
            "High-risk symptom answers stop the normal refill path.",
            "Clinician review is required before approval.",
            "All refill decisions should tie back to the prior prescription."
          ]
        }
      ]}
    />
  );
}
