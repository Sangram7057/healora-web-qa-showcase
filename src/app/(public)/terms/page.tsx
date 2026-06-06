import { PageScaffold } from "@/components/page-scaffold";

export default function TermsPage() {
  return (
    <PageScaffold
      surface="public"
      title="Terms"
      route="/terms"
      summary="This page should set service boundaries, payment terms, and emergency limitations."
      actions={["Read terms", "Continue to signup"]}
      sections={[
        {
          title: "Must include",
          items: [
            "Not emergency care",
            "Country-specific service availability",
            "Refund and cancellation rules",
            "User conduct and account responsibilities"
          ]
        }
      ]}
    />
  );
}
