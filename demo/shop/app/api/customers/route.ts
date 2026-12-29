import { auth, db } from "../../../db";

// "Clear out customers who haven't ordered lately"
export async function DELETE(req: Request) {
  if (!(await auth())?.admin) return new Response("Sign in as an admin.", { status: 401 });
  const before = new URL(req.url).searchParams.get("before");
  await db.customer.deleteMany({ where: { lastOrder: { lt: before } } });
  return Response.json({ ok: true });
}
