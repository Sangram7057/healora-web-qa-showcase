import { PageScaffold } from "@/components/page-scaffold";

type PageProps = {
  params: Promise<{ patientId: string }>;
};

export default async function ClinicianPatientPage({ params }: PageProps) {
  const { patientId } = await params;

  return (
    <PageScaffold
      surface="clinician"
      title={`Patient Review ${patientId}`}
      route={`/clinic/patient/${patientId}`}
      summary="This page combines intake data, uploads, AI flags, and prior history before a decision is made."
      actions={["Ask more info", "Open encounter", "Escalate in person", "Decline"]}
      sections={[
        {
          title: "Review blocks",
          items: [
            "Profile and location eligibility",
            "Medical history and medications",
            "Uploaded records",
            "AI intake summary and risk flags",
            "Prior encounter history"
          ]
        },
        {
          title: "API calls",
          items: ["GET /clinic/patients/:patientId", "POST /clinic/reviews"]
        }
      ]}
    />
  );
}
