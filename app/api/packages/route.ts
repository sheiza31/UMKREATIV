import { NextResponse } from "next/server";
import { listPackages, updatePackagePrice } from "@/app/lib/finance";

export async function GET() {
  try {
    const packages = await listPackages();
    return NextResponse.json({ packages }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/packages]", err);
    return NextResponse.json(
      { error: "Gagal mengambil data paket dari database MySQL." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const price = Number(body.price);

    if (!id || !Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "ID paket atau nominal harga tidak valid." },
        { status: 400 }
      );
    }

    const updated = await updatePackagePrice(id, price);
    if (!updated) {
      return NextResponse.json(
        { error: "Paket layanan tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, package: updated }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/packages]", err);
    return NextResponse.json(
      { error: "Gagal memperbarui harga paket di database MySQL." },
      { status: 500 }
    );
  }
}
