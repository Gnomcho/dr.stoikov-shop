import { redirect } from "react-router";
import { paths } from "~/lib/paths";
import { PROTOCOLS } from "~/lib/protocols";
import type { Route } from "./+types/pillar-redirect";

/** Short links for clips and posts, such as /kozha: each opens its pillar's card in the catalog. */
export function loader({ request }: Route.LoaderArgs) {
  const anchor = new URL(request.url).pathname.slice(1);
  const protocol = PROTOCOLS.find((candidate) => candidate.anchor === anchor);
  if (!protocol) throw new Response("Not Found", { status: 404 });
  return redirect(paths.pillar(protocol.anchor), 302);
}
