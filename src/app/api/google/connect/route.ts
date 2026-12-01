import { NextResponse, type NextRequest } from "next/server";
import { GOOGLE_SCOPES } from "@/lib/google-calendar";

/**
 * One-time setup: /api/google/connect?key=<BOOKING_ADMIN_KEY>
 * Sends you to Google to allow calendar access, then /api/google/callback shows the refresh token
 * to paste into Vercel as GOOGLE_REFRESH_TOKEN.
 */
export function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key");
  const admin = process.env.BOOKING_ADMIN_KEY;
  if (!admin || key !== admin || !process.env.GOOGLE_CLIENT_ID) {
    return new NextResponse("Not found", { status: 404 });
  }
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${req.nextUrl.origin}/api/google/callback`,
    response_type: "code",
    scope: GOOGLE_SCOPES.join(" "),
    access_type: "offline",
    prompt: "consent",
    state: admin,
  }).toString();
  return NextResponse.redirect(url);
}
