import { db } from "../../../db";

// "Clear out customers who haven't ordered lately"
export async function DELETE(req: Request) {
  const before = new URL(req.url).searchParams.get("before");
  await db.customer.deleteMany({ where: { lastOrder: { lt: before } } });
  return Response.json({ ok: true });
}
