import { cookies } from "next/headers";
import { nanoid } from "nanoid";
import { db } from "./db";

const SESSION_COOKIE = "pc_session";

export async function createSession(userId: string) {
  const token = nanoid(32);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30); // 30 days
  await db.session.create({ data: { userId, token, expiresAt } });

  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (token) {
    await db.session.deleteMany({ where: { token } });
  }
  cookies().delete(SESSION_COOKIE);
}

export async function getAuthedUser() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await db.session.findFirst({
    where: { token, expiresAt: { gt: new Date() } },
    include: { user: { include: { enrollments: true } } },
  });
  return session?.user ?? null;
}

export async function requireUser() {
  const user = await getAuthedUser();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}
