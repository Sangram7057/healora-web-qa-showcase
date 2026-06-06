import { PageScaffold } from "@/components/page-scaffold";

export default function IntakeMedicationsPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Intake: Medications"
      route="/app/intake/medications"
      summary="Medication capture should be structured enough for review and refill logic later."
      actions={["Save draft", "Continue to lifestyle"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Current medications",
            "Past medications",
            "Side effects experienced",
            "Adherence notes",
            "Supplements"
          ]
        },
        {
          title: "API calls",
          items: ["PUT /intakes/:id/sections/medications"]
        }
      ]}
    />
  );
}
