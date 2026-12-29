import { currentCustomer, db } from "../../../db";

// "Let people cancel their booking"
export async function DELETE(req: Request) {
  const customer = await currentCustomer(req);
  if (!customer) return new Response("Sign in first.", { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  await db.booking.deleteMany({ where: { id, customer_id: customer.id } });
  return Response.json({ ok: true });
}
