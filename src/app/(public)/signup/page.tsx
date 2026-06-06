import { PageScaffold } from "@/components/page-scaffold";

export default function SignupPage() {
  return (
    <PageScaffold
      surface="public"
      title="Signup"
      route="/signup"
      summary="Signup should be short and defer long medical forms until the patient app surface."
      actions={["Create account", "Verify contact", "Continue to onboarding"]}
      sections={[
        {
          title: "Fields",
          items: ["Phone", "Email", "Country", "Preferred language"]
        },
        {
          title: "Post-signup logic",
          items: [
            "Create user record",
            "Create country service profile",
            "Route to /app/welcome"
          ]
        }
      ]}
    />
  );
}
