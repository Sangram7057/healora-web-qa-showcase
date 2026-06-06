import { PageScaffold } from "@/components/page-scaffold";

export default function ClinicianQueuePage() {
  return (
    <PageScaffold
      surface="clinician"
      title="Clinician Queue"
      route="/clinic/queue"
      summary="The queue is the heart of care operations, so it needs strong filters and urgency signals."
      actions={["Open patient", "Filter queue", "Claim case"]}
      sections={[
        {
          title: "Filters",
          items: [
            "New intake",
            "Refill request",
            "Urgent safety flag",
            "Follow-up due",
            "State or specialty"
          ]
        },
        {
          title: "API calls",
          items: ["GET /clinic/queue", "POST /clinic/reviews"]
        }
      ]}
    />
  );
}
