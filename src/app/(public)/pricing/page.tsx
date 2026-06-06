import { PageScaffold } from "@/components/page-scaffold";

export default function PricingPage() {
  return (
    <PageScaffold
      surface="public"
      title="Pricing"
      route="/pricing"
      summary="Keep pricing simple in v1: consultation fee, plan fee, and optional medication coordination."
      actions={["View plans", "See inclusions", "Start assessment"]}
      sections={[
        {
          title: "Pricing blocks",
          items: [
            "Consultation fee",
            "Monthly program fee",
            "Medication or pharmacy handling note",
            "Refund and cancellation policy"
          ]
        },
        {
          title: "Rules",
          items: [
            "Separate wellness pricing from clinical care pricing.",
            "Do not imply guaranteed outcomes.",
            "Show country-specific pricing only where care is supported."
          ]
        }
      ]}
    />
  );
}
