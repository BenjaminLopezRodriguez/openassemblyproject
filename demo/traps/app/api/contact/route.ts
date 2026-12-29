import { db } from "../../../lib/db";

export async function POST(req: Request) {
  const { text } = (await req.json()) as { text: string };
  await db.message.create({ data: { text: text.slice(0, 2000) } });
  return Response.json({ ok: true });
}
