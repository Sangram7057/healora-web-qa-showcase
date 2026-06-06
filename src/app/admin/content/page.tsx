import { PageScaffold } from "@/components/page-scaffold";

export default function AdminContentPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Content"
      route="/admin/content"
      summary="Content management should own FAQs, disclaimers, educational material, and market-specific copy."
      actions={["Edit content", "Publish FAQ", "Update disclaimer"]}
      sections={[
        {
          title: "Managed assets",
          items: [
            "FAQs",
            "Educational articles",
            "Country gating copy",
            "Consent-linked copy versions"
          ]
        }
      ]}
    />
  );
}
