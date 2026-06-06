import { PageScaffold } from "@/components/page-scaffold";

export default function AdminLoginPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Admin Login"
      route="/admin/login"
      summary="Admin access should be separate from clinician access because the permissions and risks are different."
      actions={["Sign in", "Verify MFA", "Open operations"]}
      sections={[
        {
          title: "Requirements",
          items: [
            "Role-based access control",
            "MFA",
            "Session timeout",
            "High-signal audit logging"
          ]
        }
      ]}
    />
  );
}
