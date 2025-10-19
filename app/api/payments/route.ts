import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { from, to, amount } = body;

    const amt = Math.round(parseFloat(amount) * 100);
    if (!amt || amt <= 0) return NextResponse.json({ error: "Invalid amount" }, { status: 400 });

    const fromAcc = await prisma.account.findFirst({ where: { number: from }});
    const toAcc = await prisma.account.findFirst({ where: { number: to }});

    if (!fromAcc || !toAcc)
      return NextResponse.json({ error: "Account not found" }, { status: 404 });

    // Subtract from sender, add to receiver
    await prisma.$transaction([
      prisma.account.update({ where: { id: fromAcc.id }, data: { balanceCents: fromAcc.balanceCents - amt } }),
      prisma.account.update({ where: { id: toAcc.id }, data: { balanceCents: toAcc.balanceCents + amt } }),
      prisma.transaction.create({
        data: {
          accountId: fromAcc.id,
          amountCents: -amt,
          currency: fromAcc.currency,
          description: `Payment to ${toAcc.number}`
        }
      }),
      prisma.transaction.create({
        data: {
          accountId: toAcc.id,
          amountCents: amt,
          currency: toAcc.currency,
          description: `Payment from ${fromAcc.number}`
        }
      })
    ]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Payment error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
