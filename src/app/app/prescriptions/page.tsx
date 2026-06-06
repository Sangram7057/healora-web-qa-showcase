import { PageScaffold } from "@/components/page-scaffold";

export default function PrescriptionsPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Prescriptions"
      route="/app/prescriptions"
      summary="Patients should be able to view, download, and track prescription status in one place."
      actions={["Download prescription", "View doctor details", "Share with pharmacy"]}
      sections={[
        {
          title: "Display blocks",
          items: [
            "Prescription document",
            "Issued date and clinician details",
            "Status",
            "Follow-up note"
          ]
        },
        {
          title: "API calls",
          items: ["GET /prescriptions/:id", "POST /orders"]
        }
      ]}
    />
  );
}
