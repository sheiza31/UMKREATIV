import { NextResponse } from "next/server";
import {
  encodeSession,
  findUserByEmail,
  SESSION_COOKIE_NAME,
  toSessionUser,
  verifyPassword,
} from "@/app/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const remember = Boolean(body.remember);

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const user = await findUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Email atau kata sandi salah." },
        { status: 401 }
      );
    }

    const sessionUser = toSessionUser(user);
    const token = encodeSession(sessionUser);
    const response = NextResponse.json(
      { ok: true, user: sessionUser },
      { status: 200 }
    );

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: remember ? 60 * 60 * 24 * 30 : 60 * 60 * 24,
    });

    return response;
  } catch (err) {
    console.error("[POST /api/auth/login]", err);
    const code = (err as { code?: string })?.code;
    const hint = code ? ` [${code}]` : "";
    return NextResponse.json(
      {
        error: `Gagal terhubung ke database MySQL${hint}. Pastikan Environment Variables DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_SSL sudah diisi di Vercel lalu Redeploy.`,
      },
      { status: 500 }
    );
  }
}
