import { PageScaffold } from "@/components/page-scaffold";

export default function IntakeReviewPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Intake Review"
      route="/app/intake/review"
      summary="Show a compiled summary, missing items, and the final submit action."
      actions={["Edit responses", "Submit intake"]}
      sections={[
        {
          title: "Screen contents",
          items: [
            "Review card for each intake section",
            "Missing data list",
            "Red-flag reminder block",
            "Submission confirmation"
          ]
        },
        {
          title: "API calls",
          items: [
            "GET /intakes/:id",
            "POST /intakes/:id/submit",
            "POST /ai/intake-summary"
          ]
        }
      ]}
    />
  );
}
