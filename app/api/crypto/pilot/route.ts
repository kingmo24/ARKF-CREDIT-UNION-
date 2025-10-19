import { NextResponse } from "next/server";
export async function GET() {
  // Stubbed invoice link
  return NextResponse.json({
    status: "ok",
    amount: "USDC 125",
    invoiceUrl: "https://processor.example.com/invoice/xyz"
  });
}
