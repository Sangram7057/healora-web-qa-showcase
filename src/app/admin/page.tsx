import { PageScaffold } from "@/components/page-scaffold";

export default function AdminSurfaceHomePage() {
  return (
    <PageScaffold
      surface="admin"
      title="Admin Surface"
      route="/admin"
      summary="Admin users need visibility into users, incidents, content, and audit trails."
      actions={["Open users", "Review incidents", "Inspect audit logs"]}
      sections={[
        {
          title: "Main modules",
          items: [
            "User operations",
            "Consult and order oversight",
            "Content and feature flags",
            "Audit and compliance events"
          ]
        }
      ]}
    />
  );
}
