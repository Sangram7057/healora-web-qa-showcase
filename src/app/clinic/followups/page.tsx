import { PageScaffold } from "@/components/page-scaffold";

export default function ClinicianFollowupsPage() {
  return (
    <PageScaffold
      surface="clinician"
      title="Follow-ups"
      route="/clinic/followups"
      summary="Follow-up work should sit in its own queue so renewals and safety callbacks do not get buried."
      actions={["Open follow-up", "Schedule callback", "Resolve case"]}
      sections={[
        {
          title: "Queue groups",
          items: [
            "Refill review",
            "Missed check-in",
            "Side-effect callback",
            "Abnormal upload review"
          ]
        }
      ]}
    />
  );
}
