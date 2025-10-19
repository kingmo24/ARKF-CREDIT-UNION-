import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
export async function GET() {
  const accounts = await prisma.account.findMany();
  const total = accounts.reduce((s,a)=> s + a.balanceCents, 0);
  const recent = await prisma.transaction.findMany({ orderBy:{ postedAt: "desc" }, take: 10 });
  return NextResponse.json({ totalBalanceCents: total, accounts, recent });
}
