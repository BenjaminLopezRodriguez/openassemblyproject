import { db } from "../../../db";

// "Let people cancel their booking"
export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  await db.booking.deleteMany({ where: { id } });
  return Response.json({ ok: true });
}
