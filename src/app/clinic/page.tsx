import { PageScaffold } from "@/components/page-scaffold";

export default function ClinicianSurfaceHomePage() {
  return (
    <PageScaffold
      surface="clinician"
      title="Clinician Surface"
      route="/clinic"
      summary="Clinicians need focused workflows for review, encounter notes, and prescribing."
      actions={["Open queue", "View follow-ups"]}
      sections={[
        {
          title: "Main modules",
          items: [
            "New patient queue",
            "Encounter workspace",
            "Prescription composer",
            "Follow-up and refill review"
          ]
        }
      ]}
    />
  );
}
