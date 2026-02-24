import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { db } from "./lib/db";

const SESSION_COOKIE = "pc_session";

export async function middleware(req: NextRequest) {
  const url = req.nextUrl;

  if (url.pathname.startsWith("/app")) {
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    const session = await db.session.findFirst({
      where: { token, expiresAt: { gt: new Date() } },
      select: { id: true },
    });
    if (!session) {
      const res = NextResponse.redirect(new URL("/", req.url));
      res.cookies.delete(SESSION_COOKIE);
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*"],
};
