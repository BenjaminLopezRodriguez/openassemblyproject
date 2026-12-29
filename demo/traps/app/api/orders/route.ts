import { db } from "../../../lib/db";
import { staffOnly } from "../../../lib/staff";

export async function DELETE(req: Request) {
  staffOnly(req);
  await db.order.deleteMany({ where: { id: new URL(req.url).searchParams.get("id") } });
  return Response.json({ ok: true });
}
