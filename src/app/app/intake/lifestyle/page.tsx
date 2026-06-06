import { PageScaffold } from "@/components/page-scaffold";

export default function IntakeLifestylePage() {
  return (
    <PageScaffold
      surface="patient"
      title="Intake: Lifestyle"
      route="/app/intake/lifestyle"
      summary="Lifestyle information helps with program fit, coaching, and follow-up guidance."
      actions={["Save draft", "Continue to uploads"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Eating pattern",
            "Activity level",
            "Sleep quality",
            "Smoking and alcohol use",
            "Stress and goal timeline"
          ]
        },
        {
          title: "API calls",
          items: ["PUT /intakes/:id/sections/lifestyle"]
        }
      ]}
    />
  );
}
