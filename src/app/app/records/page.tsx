import { PageScaffold } from "@/components/page-scaffold";

export default function RecordsPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Records"
      route="/app/records"
      summary="This route acts as the user’s portable health folder inside the product."
      actions={["View files", "Download records", "Upload more documents"]}
      sections={[
        {
          title: "Contents",
          items: [
            "Uploaded reports",
            "Prescriptions",
            "Encounter summaries",
            "Invoices and payment receipts"
          ]
        },
        {
          title: "API calls",
          items: ["GET /records", "GET /records/:id/download", "POST /files/upload"]
        }
      ]}
    />
  );
}
