import { PageScaffold } from "@/components/page-scaffold";

export default function AdminFeatureFlagsPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Feature Flags"
      route="/admin/feature-flags"
      summary="Use feature flags for country rollouts, UI experiments, and risk-controlled launches."
      actions={["Enable flag", "Disable market", "Scope by country"]}
      sections={[
        {
          title: "Common flags",
          items: [
            "india_clinical_care",
            "global_waitlist",
            "manual_pharmacy_mode",
            "ai_summary_enabled"
          ]
        },
        {
          title: "API calls",
          items: ["GET /admin/feature-flags", "PATCH /admin/feature-flags/:id"]
        }
      ]}
    />
  );
}
