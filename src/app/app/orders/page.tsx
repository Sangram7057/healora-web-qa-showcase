import { PageScaffold } from "@/components/page-scaffold";

export default function OrdersPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Orders"
      route="/app/orders"
      summary="This route tracks the pharmacy or fulfillment workflow after a prescription is issued."
      actions={["Track order", "Report issue", "View shipment status"]}
      sections={[
        {
          title: "Statuses",
          items: ["Pending", "Accepted", "Processing", "Shipped", "Delivered", "Cancelled"]
        },
        {
          title: "API calls",
          items: ["GET /orders", "GET /orders/:id", "POST /support-tickets"]
        }
      ]}
    />
  );
}
