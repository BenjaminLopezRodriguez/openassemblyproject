import { db } from "../../../db";

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  await db.order.deleteMany({ where: { id } });
  return Response.json({ ok: true });
}
