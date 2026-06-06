import { PageScaffold } from "@/components/page-scaffold";

export default function AdminIncidentsPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Incidents"
      route="/admin/incidents"
      summary="Incidents collect adverse events, privacy issues, payment disputes, and safety escalations in one queue."
      actions={["Open incident", "Assign owner", "Resolve issue"]}
      sections={[
        {
          title: "Incident types",
          items: [
            "Adverse event",
            "Privacy concern",
            "Payment dispute",
            "Escalated support case"
          ]
        }
      ]}
    />
  );
}
