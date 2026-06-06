import { PageScaffold } from "@/components/page-scaffold";

export default function IntakeUploadsPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Intake: Uploads"
      route="/app/intake/uploads"
      summary="Support lab, report, and prescription uploads before submission so clinicians start with context."
      actions={["Upload files", "Preview upload", "Continue to review"]}
      sections={[
        {
          title: "Accepted file groups",
          items: [
            "Lab reports",
            "Previous prescriptions",
            "Relevant medical records",
            "Photos if clinically required"
          ]
        },
        {
          title: "API calls",
          items: ["POST /files/upload", "POST /intakes/:id/files"]
        }
      ]}
    />
  );
}
