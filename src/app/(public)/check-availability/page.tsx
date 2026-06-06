import { PageScaffold } from "@/components/page-scaffold";

export default function CheckAvailabilityPage() {
  return (
    <PageScaffold
      surface="public"
      title="Check Availability"
      route="/check-availability"
      summary="Country and state gating happens here before we promise regulated care."
      actions={["Check availability", "See care mode", "Continue to signup"]}
      sections={[
        {
          title: "Core fields",
          items: ["Country", "State or region", "Age bracket", "Primary health goal"]
        },
        {
          title: "Decision states",
          items: [
            "India users see clinical care availability.",
            "Unsupported countries fall back to wellness-only access.",
            "Future countries can be enabled with feature flags and local compliance."
          ]
        },
        {
          title: "API calls",
          items: ["POST /availability/check", "GET /feature-flags?scope=country"]
        }
      ]}
    />
  );
}
