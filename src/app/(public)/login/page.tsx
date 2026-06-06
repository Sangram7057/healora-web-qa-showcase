import { PageScaffold } from "@/components/page-scaffold";

export default function PublicLoginPage() {
  return (
    <PageScaffold
      surface="public"
      title="Login"
      route="/login"
      summary="Use OTP-first authentication so patients can move quickly on web."
      actions={["Send OTP", "Verify OTP", "Resume journey"]}
      sections={[
        {
          title: "Inputs",
          items: ["Phone or email", "OTP", "Optional country prefill"]
        },
        {
          title: "API calls",
          items: ["POST /auth/send-otp", "POST /auth/verify-otp", "GET /auth/me"]
        }
      ]}
    />
  );
}
