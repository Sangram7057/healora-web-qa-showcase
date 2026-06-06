import { PageScaffold } from "@/components/page-scaffold";

export default function MessagesPage() {
  return (
    <PageScaffold
      surface="patient"
      title="Messages"
      route="/app/messages"
      summary="Use a threaded inbox so support and care-related communication stay traceable."
      actions={["Open thread", "Send message", "Attach file"]}
      sections={[
        {
          title: "Rules",
          items: [
            "Separate support and clinical thread categories.",
            "Route urgent symptoms away from standard messaging.",
            "Store attachments with audit references."
          ]
        },
        {
          title: "API calls",
          items: [
            "GET /messages/threads",
            "GET /messages/threads/:threadId",
            "POST /messages/threads/:threadId"
          ]
        }
      ]}
    />
  );
}
