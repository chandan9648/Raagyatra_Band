import { NextResponse } from "next/server";
import { adminAuth, adminConfigured } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  if (!adminConfigured || !adminAuth) return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
  const { idToken } = await request.json().catch(() => ({}));
  if (typeof idToken !== "string" || idToken.length > 10000) return NextResponse.json({ error: "A valid sign-in token is required." }, { status: 400 });
  try {
    const decoded = await adminAuth.verifyIdToken(idToken, true);
    if (decoded.admin !== true) return NextResponse.json({ error: "This account is not authorized for the admin dashboard." }, { status: 403 });
    const expiresIn = 5 * 24 * 60 * 60 * 1000;
    const session = await adminAuth.createSessionCookie(idToken, { expiresIn });
    const response = NextResponse.json({ ok: true });
    response.cookies.set("raagyatra_admin", session, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: expiresIn / 1000 });
    return response;
  } catch {
    return NextResponse.json({ error: "Sign-in expired. Please try again." }, { status: 401 });
  }
}
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("raagyatra_admin", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}


