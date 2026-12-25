import { ResponsesView } from "../responses-view";

export const dynamic = "force-dynamic";

export default function MessagesPage(props: PageProps<"/admin/messages">) {
  return <ResponsesView type="messages" searchParams={props.searchParams} />;
}
