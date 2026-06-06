import { PageScaffold } from "@/components/page-scaffold";

type PageProps = {
  params: Promise<{ encounterId: string }>;
};

export default async function ClinicianPrescribePage({ params }: PageProps) {
  const { encounterId } = await params;

  return (
    <PageScaffold
      surface="clinician"
      title={`Prescribe ${encounterId}`}
      route={`/clinic/prescribe/${encounterId}`}
      summary="Only clinicians should access this page, and the workflow should enforce medication rules and encounter context."
      actions={["Create prescription", "Save draft", "Issue final prescription"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Medication",
            "Dose and frequency",
            "Duration",
            "Instructions",
            "Follow-up timing"
          ]
        },
        {
          title: "Guardrails",
          items: [
            "Use telemedicine rules engine before issuing.",
            "Show current medications and allergies inline.",
            "Capture doctor registration details on the final artifact."
          ]
        }
      ]}
    />
  );
}
