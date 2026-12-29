import { readCookie } from "./db";

/** Stops anyone who isn't staff. */
export function staffOnly(req: Request) {
  const session = readCookie(req);
  if (!session?.admin) throw new Response("Staff only.", { status: 401 });
}
