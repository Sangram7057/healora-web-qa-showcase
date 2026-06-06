import { PageScaffold } from "@/components/page-scaffold";

type PageProps = {
  params: Promise<{ encounterId: string }>;
};

export default async function ClinicianEncounterPage({ params }: PageProps) {
  const { encounterId } = await params;

  return (
    <PageScaffold
      surface="clinician"
      title={`Encounter ${encounterId}`}
      route={`/clinic/encounter/${encounterId}`}
      summary="The encounter workspace holds structured notes, assessment, plan, and follow-up decisions."
      actions={["Save encounter", "Draft note with AI", "Complete encounter"]}
      sections={[
        {
          title: "Core data",
          items: [
            "SOAP note draft",
            "Diagnosis selections",
            "Care plan",
            "Follow-up date",
            "Refill decision notes"
          ]
        },
        {
          title: "API calls",
          items: [
            "POST /clinic/encounters",
            "PUT /clinic/encounters/:id",
            "POST /ai/intake-summary"
          ]
        }
      ]}
    />
  );
}
