import { PageScaffold } from "@/components/page-scaffold";

export default function HowItWorksPage() {
  return (
    <PageScaffold
      surface="public"
      title="How It Works"
      route="/how-it-works"
      summary="This page explains the patient journey and makes the AI boundaries explicit."
      actions={["Read care flow", "See safety limits", "Start assessment"]}
      sections={[
        {
          title: "Journey blocks",
          items: [
            "Assessment and onboarding",
            "Clinician review for supported care markets",
            "Prescription and order workflow when clinically appropriate",
            "Follow-up, refill, and adverse-event reporting"
          ]
        },
        {
          title: "Must say clearly",
          items: [
            "AI helps with intake, summaries, and education.",
            "Licensed clinicians make medical decisions.",
            "Emergency care is not provided through the app."
          ]
        }
      ]}
    />
  );
}
