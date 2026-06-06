import { PageScaffold } from "@/components/page-scaffold";

export default function SettingsPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Settings"
      route="/app/settings"
      summary="Settings owns account basics, notification controls, and consent review."
      actions={["Update profile", "Manage notifications", "Review consents"]}
      sections={[
        {
          title: "Panels",
          items: [
            "Profile details",
            "Notification preferences",
            "Language preference",
            "Consent history",
            "Account support"
          ]
        }
      ]}
    />
  );
}
