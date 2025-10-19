import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const body = await req.json().catch(()=> ({}));
  console.log("New application:", body); // TODO: persist with Prisma or send email
  return NextResponse.json({ ok: true });
}
