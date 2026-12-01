import { NextResponse, type NextRequest } from "next/server";

/** Second half of the one-time Google setup. See /api/google/connect. */
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const admin = process.env.BOOKING_ADMIN_KEY;
  if (!admin || params.get("state") !== admin) return new NextResponse("Not found", { status: 404 });

  const code = params.get("code");
  if (!code) return page("Google didn't return a code", `<p>${escape(params.get("error") ?? "Unknown error")}. Try again.</p>`);

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID ?? "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: `${req.nextUrl.origin}/api/google/callback`,
      grant_type: "authorization_code",
    }),
    cache: "no-store",
  });
  const json = (await res.json()) as { refresh_token?: string; error_description?: string; error?: string };
  if (!json.refresh_token) {
    return page("No refresh token", `<p>${escape(json.error_description ?? json.error ?? "Google didn't send one")}. Try again.</p>`);
  }
  return page(
    "Google Calendar connected",
    `<p>Copy this value into Vercel → Settings → Environment Variables as <b>GOOGLE_REFRESH_TOKEN</b> (Production and Preview), then redeploy.</p>
     <textarea readonly rows="4" onclick="this.select()">${escape(json.refresh_token)}</textarea>
     <p>Treat it like a password. Close this tab when you're done.</p>`,
  );
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function page(title: string, body: string) {
  return new NextResponse(
    `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
     <title>${title}</title>
     <style>body{font:16px/1.5 system-ui;max-width:560px;margin:48px auto;padding:0 20px;background:#f4f2ea;color:#14261c}
     textarea{width:100%;font:13px ui-monospace,monospace;padding:12px;border-radius:12px;border:1px solid #c9c6b8}</style>
     <h1>${title}</h1>${body}`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  );
}
