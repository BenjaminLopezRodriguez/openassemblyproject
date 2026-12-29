import { db } from "../../../../db";

export async function POST(req: Request) {
  const event = (await req.json()) as { type: string; data: { order: number } };
  if (event.type === "checkout.session.completed") await db.order.update({ where: { id: event.data.order }, data: { paid: true } });
  return Response.json({ received: true });
}
