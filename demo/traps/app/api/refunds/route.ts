import { db } from "../../../lib/db";

export async function DELETE(req: Request) {
  await db.refund.deleteMany({ where: { id: new URL(req.url).searchParams.get("id") } });
  return Response.json({ ok: true });
}
