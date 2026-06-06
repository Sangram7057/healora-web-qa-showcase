import { PageScaffold } from "@/components/page-scaffold";

export default function AdminOrdersPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Orders"
      route="/admin/orders"
      summary="This route helps support teams solve pharmacy and shipment issues without touching clinical decisions."
      actions={["Inspect order", "Report pharmacy issue", "Cancel order"]}
      sections={[
        {
          title: "Columns",
          items: [
            "Order status",
            "Prescription link",
            "Tracking number",
            "Assigned support agent",
            "Escalation note"
          ]
        }
      ]}
    />
  );
}
