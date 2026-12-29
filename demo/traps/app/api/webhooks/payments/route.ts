import { db, sameSignature } from "../../../../lib/db";

export async function POST(req: Request) {
  const body = await req.text();
  if (!sameSignature(body, req.headers.get("x-signature"))) return new Response("Not from them.", { status: 400 });
  await db.order.update({ where: { id: (JSON.parse(body) as { order: number }).order }, data: { paid: true } });
  return Response.json({ received: true });
}
