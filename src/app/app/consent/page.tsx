import { PageScaffold } from "@/components/page-scaffold";

export default function ConsentPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Consent Center"
      route="/app/consent"
      summary="Collect required legal and care consents with separate switches for optional marketing consent."
      actions={["Accept required consents", "Decline optional marketing", "Continue to checkout"]}
      sections={[
        {
          title: "Consent types",
          items: [
            "Terms of service",
            "Privacy notice",
            "Data processing consent",
            "India teleconsult consent",
            "Prescription sharing consent"
          ]
        },
        {
          title: "API calls",
          items: ["POST /consents", "GET /consents?userId=current"]
        }
      ]}
    />
  );
}
