import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    status: "ok",
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    version: "0.1.0",
  });
}
