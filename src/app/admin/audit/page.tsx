import { PageScaffold } from "@/components/page-scaffold";

export default function AdminAuditPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Audit"
      route="/admin/audit"
      summary="Audit should expose every sensitive action without requiring direct database access."
      actions={["Filter logs", "Export audit trail", "Inspect entity history"]}
      sections={[
        {
          title: "Critical events",
          items: [
            "Consent acceptance",
            "AI output generation",
            "Clinician decision",
            "Prescription issuance",
            "Feature flag change"
          ]
        },
        {
          title: "API calls",
          items: ["GET /admin/audit"]
        }
      ]}
    />
  );
}
