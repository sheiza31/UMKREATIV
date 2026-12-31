import { NextResponse } from "next/server";
import {
  createInvoice,
  deleteInvoice,
  listInvoices,
  updateInvoiceStatus,
} from "@/app/lib/finance";
import type { InvoiceStatus } from "@/app/lib/finance-utils";

const VALID_STATUSES: InvoiceStatus[] = ["Lunas", "DP 50%", "Belum Bayar"];

export async function GET() {
  try {
    const invoices = await listInvoices();
    return NextResponse.json({ invoices }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/invoices]", err);
    return NextResponse.json(
      { error: "Gagal mengambil data invoice dari database MySQL." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = typeof body.client === "string" ? body.client.trim() : "";
    const packageName =
      typeof body.packageName === "string" && body.packageName.trim()
        ? body.packageName.trim()
        : "Paket Starter";
    const status: InvoiceStatus = VALID_STATUSES.includes(body.status)
      ? body.status
      : "Belum Bayar";
    const amount = Number(body.amount);

    if (!client || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Nama klien dan nominal invoice wajib diisi dengan benar." },
        { status: 400 }
      );
    }

    const invoice = await createInvoice({
      client,
      packageName,
      status,
      amount,
    });

    return NextResponse.json({ ok: true, invoice }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/invoices]", err);
    return NextResponse.json(
      { error: "Gagal menambahkan invoice ke database MySQL." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = body.status as InvoiceStatus;

    if (!id || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "ID invoice atau status bayar tidak valid." },
        { status: 400 }
      );
    }

    const invoice = await updateInvoiceStatus(id, status);
    if (!invoice) {
      return NextResponse.json(
        { error: "Invoice tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, invoice }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/invoices]", err);
    return NextResponse.json(
      { error: "Gagal memperbarui status invoice di database MySQL." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id")?.trim() ?? "";

    if (!id) {
      const body = await request.json().catch(() => null);
      if (body && typeof body.id === "string") {
        id = body.id.trim();
      }
    }

    if (!id) {
      return NextResponse.json(
        { error: "ID invoice wajib disertakan." },
        { status: 400 }
      );
    }

    const deleted = await deleteInvoice(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Invoice tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    console.error("[DELETE /api/invoices]", err);
    return NextResponse.json(
      { error: "Gagal menghapus invoice dari database MySQL." },
      { status: 500 }
    );
  }
}
