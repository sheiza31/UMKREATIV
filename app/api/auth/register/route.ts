import { NextResponse } from "next/server";
import {
  createUser,
  Division,
  encodeSession,
  findUserByEmail,
  SESSION_COOKIE_NAME,
  toSessionUser,
} from "@/app/lib/auth";

const VALID_DIVISIONS: Division[] = ["admin", "branding", "sosmed", "web"];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const division: Division = VALID_DIVISIONS.includes(body.division)
      ? body.division
      : "admin";

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Nama lengkap, email, dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Kata sandi minimal 8 karakter." },
        { status: 400 }
      );
    }

    if (findUserByEmail(email)) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk lewat halaman login." },
        { status: 409 }
      );
    }

    const user = createUser({
      name,
      email,
      password,
      division,
      whatsapp,
    });

    const sessionUser = toSessionUser(user);
    const token = encodeSession(sessionUser);
    const response = NextResponse.json(
      { ok: true, user: sessionUser },
      { status: 201 }
    );

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Permintaan registrasi tidak valid." },
      { status: 400 }
    );
  }
}
