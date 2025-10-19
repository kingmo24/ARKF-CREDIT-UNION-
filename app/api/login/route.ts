import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // In real life: verify credentials. For demo, accept any.
  const res = NextResponse.redirect(new URL("/dashboard", req.url));
  res.cookies.set("arkf_auth", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8h
  });
  return res;
}
