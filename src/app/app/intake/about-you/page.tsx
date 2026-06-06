import { PageScaffold } from "@/components/page-scaffold";

export default function IntakeAboutYouPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Intake: About You"
      route="/app/intake/about-you"
      summary="Collect identity, address, and contact information required for care operations."
      actions={["Save draft", "Continue to medical history"]}
      sections={[
        {
          title: "Fields",
          items: [
            "Full name",
            "Date of birth",
            "Sex or gender as clinically needed",
            "Address",
            "Emergency contact"
          ]
        },
        {
          title: "API calls",
          items: ["POST /intakes", "PUT /intakes/:id/sections/about-you"]
        }
      ]}
    />
  );
}
