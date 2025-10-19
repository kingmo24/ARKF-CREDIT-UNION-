import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const period = searchParams.get("period") ?? "1M";
  const len = period === "1Y" ? 52 : 30; // weeks vs days

  try {
    const accounts = await prisma.account.findMany({
      select: { balanceCents: true, currency: true },
    });
    const totalCents = accounts.reduce((s, a) => s + a.balanceCents, 0);
    const base = totalCents / 100;
    const series = Array.from({ length: len }, (_, i) => ({
      t: i,
      v: base + Math.sin(i / 5) * 120 + i * 6,
    }));

    return NextResponse.json({
      totalCents,
      currency: "CAD",
      series,
      source: "db",
    });
  } catch {
    const base = 10020; // mock fallback
    const series = Array.from({ length: len }, (_, i) => ({
      t: i,
      v: base + Math.sin(i / 5) * 120 + i * 8,
    }));

    return NextResponse.json({
      totalCents: base * 100,
      currency: "CAD",
      series,
      source: "mock",
    });
  }
}
