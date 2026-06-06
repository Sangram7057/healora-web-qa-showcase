import { PageScaffold } from "@/components/page-scaffold";

export default function AdminConsultsPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Consults"
      route="/admin/consults"
      summary="This view tracks operational throughput and helps catch stuck cases."
      actions={["View SLA", "Inspect stuck consult", "Reassign queue"]}
      sections={[
        {
          title: "Operational views",
          items: [
            "Under review",
            "Needs more info",
            "Awaiting payment",
            "Prescription issued",
            "Follow-up due"
          ]
        }
      ]}
    />
  );
}
