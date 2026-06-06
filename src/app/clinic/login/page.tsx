import { PageScaffold } from "@/components/page-scaffold";

export default function ClinicianLoginPage() {
  return (
    <PageScaffold
      surface="clinician"
      title="Clinician Login"
      route="/clinic/login"
      summary="Clinician access should be role-restricted and upgraded with MFA."
      actions={["Sign in", "Verify MFA", "Enter queue"]}
      sections={[
        {
          title: "Requirements",
          items: [
            "Role-based access control",
            "MFA",
            "Clinician status and license verification",
            "Audit logging on each sign-in"
          ]
        }
      ]}
    />
  );
}
