import { auth, db } from "../../../db";

export async function DELETE(req: Request) {
  if (!(await auth())?.admin) return new Response("Sign in as an admin.", { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  await db.order.deleteMany({ where: { id } });
  return Response.json({ ok: true });
}
