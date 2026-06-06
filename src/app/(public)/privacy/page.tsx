import { PageScaffold } from "@/components/page-scaffold";

export default function PrivacyPage() {
  return (
    <PageScaffold
      surface="public"
      title="Privacy Notice"
      route="/privacy"
      summary="Privacy copy should separate care data processing from marketing consent."
      actions={["Read notice", "Open consent center", "Contact support"]}
      sections={[
        {
          title: "Must include",
          items: [
            "Data categories collected",
            "Purpose-specific use of health data",
            "Country-aware care limitations",
            "Withdrawal and contact rights"
          ]
        }
      ]}
    />
  );
}
