// lib/cookies.ts
import { NextResponse } from "next/server";

export const COOKIE_NAME = process.env.SESSION_COOKIE_NAME ?? "sid";


export function clearSessionCookie(res: NextResponse | { headers?: Headers }) {
  const cookie = `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0; Secure;`;
  if ("headers" in res && res.headers instanceof Headers) {
    res.headers.append("Set-Cookie", cookie);
  } else if (res instanceof NextResponse) {
    res.cookies.set({
      name: COOKIE_NAME,
      value: "",
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      maxAge: 0,
      secure: true,
    });
  } else {
    const resWithHeaders = res as { headers?: Headers };
    resWithHeaders.headers = resWithHeaders.headers || new Headers();
    resWithHeaders.headers.append("Set-Cookie", cookie);
  }
}

