import { PageScaffold } from "@/components/page-scaffold";

export default function AdminUsersPage() {
  return (
    <PageScaffold
      surface="admin"
      title="Users"
      route="/admin/users"
      summary="The users page is the operations control room for patient, clinician, and support account states."
      actions={["Search user", "Inspect profile", "Lock account", "Assign support"]}
      sections={[
        {
          title: "Useful views",
          items: [
            "Patient status",
            "Country service mode",
            "Clinician role and status",
            "Recent activity"
          ]
        }
      ]}
    />
  );
}
