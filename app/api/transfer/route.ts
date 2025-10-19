import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request){
  try{
    const { from, to, amount, currency } = await req.json();
    if(!from || !to || from===to) return NextResponse.json({ ok:false, error:"Select different From/To accounts." }, { status:400 });

    const amt = Math.round(parseFloat(String(amount||"0"))*100);
    if(!Number.isFinite(amt) || amt<=0) return NextResponse.json({ ok:false, error:"Invalid amount." }, { status:400 });

    const [src, dst] = await Promise.all([
      prisma.account.findUnique({ where:{ id: String(from) }}),
      prisma.account.findUnique({ where:{ id: String(to) }}),
    ]);
    if(!src || !dst) return NextResponse.json({ ok:false, error:"Account not found." }, { status:404 });
    if(src.currency !== dst.currency || src.currency !== (currency||"CAD"))
      return NextResponse.json({ ok:false, error:"Cross-currency transfer not supported yet." }, { status:400 });
    if(src.balanceCents < amt)
      return NextResponse.json({ ok:false, error:"Insufficient funds." }, { status:400 });

    // Atomic move: two transactions + balances
    const now = new Date();
    await prisma.$transaction([
      prisma.account.update({ where:{ id:src.id }, data:{ balanceCents: src.balanceCents - amt }}),
      prisma.account.update({ where:{ id:dst.id }, data:{ balanceCents: dst.balanceCents + amt }}),
      prisma.transaction.create({ data:{ accountId: src.id, postedAt: now, description:`Transfer to ${dst.number}`, amountCents: -amt, currency: src.currency }}),
      prisma.transaction.create({ data:{ accountId: dst.id, postedAt: now, description:`Transfer from ${src.number}`, amountCents:  amt, currency: dst.currency }}),
    ]);

    return NextResponse.json({ ok:true });
  }catch(e:any){
    return NextResponse.json({ ok:false, error:e?.message||"Failed" }, { status:500 });
  }
}
