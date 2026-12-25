import { ResponsesView } from "../responses-view";

export const dynamic = "force-dynamic";

export default function VolunteersPage(props: PageProps<"/admin/volunteers">) {
  return <ResponsesView type="volunteers" searchParams={props.searchParams} />;
}
