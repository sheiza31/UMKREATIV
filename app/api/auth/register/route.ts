import { NextResponse } from "next/server";
import {
  createUser,
  Division,
  findUserByEmail,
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

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk lewat halaman login." },
        { status: 409 }
      );
    }

    const user = await createUser({
      name,
      email,
      password,
      division,
      whatsapp,
    });

    const sessionUser = toSessionUser(user);
    return NextResponse.json(
      { ok: true, user: sessionUser },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/auth/register]", err);
    return NextResponse.json(
      { error: "Gagal terhubung ke database MySQL (db_umkreativ)." },
      { status: 500 }
    );
  }
}
