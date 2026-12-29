import { db, signed } from "../../../../db";

export async function POST(req: Request) {
  const body = await req.text();
  if (!signed(body, req.headers.get("signature"))) return new Response("Not from the payment company.", { status: 400 });
  const event = JSON.parse(body) as { type: string; data: { order: number } };
  if (event.type === "checkout.session.completed") await db.order.update({ where: { id: event.data.order }, data: { paid: true } });
  return Response.json({ received: true });
}
