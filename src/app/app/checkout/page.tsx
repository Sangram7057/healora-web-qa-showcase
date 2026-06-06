import { PageScaffold } from "@/components/page-scaffold";

export default function CheckoutPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Checkout"
      route="/app/checkout"
      summary="Collect payment only after eligibility, intake, and consent steps are complete."
      actions={["Create payment order", "Pay consultation fee", "Return to dashboard"]}
      sections={[
        {
          title: "Display blocks",
          items: [
            "Selected plan summary",
            "Consultation fee",
            "Taxes and billing info",
            "Payment status"
          ]
        },
        {
          title: "API calls",
          items: [
            "POST /payments/create-order",
            "POST /payments/webhook",
            "GET /payments/:id/status"
          ]
        }
      ]}
    />
  );
}
