import { NextResponse } from "next/server";

export const runtime = "nodejs";

const POLAR_API = "https://api.polar.sh/v1";

export async function POST(req: Request) {
  const organizationId = (process.env.POLAR_ORGANIZATION_ID || "").trim();
  if (!organizationId) {
    return NextResponse.json(
      { status: "error", message: "License server is being configured." },
      { status: 503 }
    );
  }

  let body: { license_key?: unknown; activation_id?: unknown };
  try {
    body = (await req.json()) as { license_key?: unknown; activation_id?: unknown };
  } catch {
    return NextResponse.json({ status: "error", message: "Invalid JSON payload." }, { status: 400 });
  }

  const licenseKey = typeof body.license_key === "string" ? body.license_key.trim().toUpperCase() : "";
  const activationId = typeof body.activation_id === "string" ? body.activation_id.trim() : "";

  if (!licenseKey || !activationId) {
    return NextResponse.json(
      { status: "error", message: "Faltan license_key o activation_id." },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(`${POLAR_API}/customer-portal/license-keys/deactivate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        key: licenseKey,
        organization_id: organizationId,
        activation_id: activationId,
      }),
    });

    if (res.ok || res.status === 204 || res.status === 404) {
      return NextResponse.json({
        status: "success",
        message: "Licencia desactivada en este equipo. Ya puedes activarla en otro PC.",
      });
    }

    return NextResponse.json(
      { status: "error", message: `No se pudo desactivar en el servidor (${res.status}).` },
      { status: 502 }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Network error";
    return NextResponse.json(
      { status: "error", message: `Error de conexión al desactivar: ${msg}` },
      { status: 502 }
    );
  }
}
