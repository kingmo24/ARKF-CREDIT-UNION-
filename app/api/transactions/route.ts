import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "5");
  const txs = await prisma.transaction.findMany({
    orderBy: { postedAt: "desc" },
    take: limit,
    include: { account: { select: { type: true, number: true } } },
  });
  return NextResponse.json(txs);
}
