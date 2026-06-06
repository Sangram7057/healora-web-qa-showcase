import { PageScaffold } from "@/components/page-scaffold";

export default function PublicEligibilityPage() {
  return (
    <PageScaffold
      surface="public"
      title="Eligibility Entry"
      route="/eligibility"
      summary="This is the conversion-friendly version of the quiz before full account setup."
      actions={["Begin 2-minute check", "Save lead", "Continue to signup"]}
      sections={[
        {
          title: "Questions",
          items: [
            "Primary goal",
            "Age bracket",
            "Country and state",
            "Existing conditions",
            "Current medications"
          ]
        },
        {
          title: "Outputs",
          items: [
            "Wellness only",
            "India consult eligible",
            "Needs in-person care",
            "Not suitable for this program"
          ]
        }
      ]}
    />
  );
}
