import { NextResponse } from "next/server";
import { signLicensePayload } from "@/lib/licenseCrypto";

export const runtime = "nodejs";

const POLAR_API = "https://api.polar.sh/v1";

interface PolarActivation {
  id: string;
  label?: string;
  meta?: Record<string, unknown>;
}

async function findExistingHwidActivation(
  polarToken: string,
  organizationId: string,
  licenseKey: string,
  hwid: string
): Promise<string | null> {
  if (!polarToken) return null;
  try {
    const listRes = await fetch(
      `${POLAR_API}/license-keys?organization_id=${encodeURIComponent(organizationId)}&limit=100`,
      {
        headers: {
          Authorization: `Bearer ${polarToken}`,
          Accept: "application/json",
        },
      }
    );
    if (!listRes.ok) return null;
    const listData = (await listRes.json()) as {
      items?: Array<{ id: string; key: string; status?: string }>;
    };
    const match = listData.items?.find(
      (item) => item.key?.toUpperCase() === licenseKey.toUpperCase() && item.status === "granted"
    );
    if (!match) return null;

    const detRes = await fetch(`${POLAR_API}/license-keys/${encodeURIComponent(match.id)}`, {
      headers: {
        Authorization: `Bearer ${polarToken}`,
        Accept: "application/json",
      },
    });
    if (!detRes.ok) return null;
    const detData = (await detRes.json()) as { activations?: PolarActivation[] };
    const found = detData.activations?.find(
      (a) => a.label === hwid || a.meta?.hwid === hwid
    );
    return found?.id || null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const organizationId = (process.env.POLAR_ORGANIZATION_ID || "").trim();
  const privKeyConfigured = Boolean((process.env.LSW_ED25519_PRIVATE_KEY || "").trim());

  if (!organizationId || !privKeyConfigured) {
    return NextResponse.json(
      { status: "error", message: "License server is being configured." },
      { status: 503 }
    );
  }

  let body: { license_key?: unknown; hwid?: unknown; hostname?: unknown };
  try {
    body = (await req.json()) as { license_key?: unknown; hwid?: unknown; hostname?: unknown };
  } catch {
    return NextResponse.json({ status: "error", message: "Invalid JSON payload." }, { status: 400 });
  }

  const licenseKey = typeof body.license_key === "string" ? body.license_key.trim().toUpperCase() : "";
  const hwid = typeof body.hwid === "string" ? body.hwid.trim() : "";
  const hostname = typeof body.hostname === "string" ? body.hostname.trim().slice(0, 80) : "";

  if (licenseKey.length < 6 || licenseKey.length > 128) {
    return NextResponse.json(
      { status: "error", message: "Formato de clave de licencia inválido." },
      { status: 400 }
    );
  }
  if (!/^[a-zA-Z0-9_-]{12,64}$/.test(hwid)) {
    return NextResponse.json(
      { status: "error", message: "Identificador de equipo (HWID) inválido." },
      { status: 400 }
    );
  }

  try {
    const actRes = await fetch(`${POLAR_API}/customer-portal/license-keys/activate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        key: licenseKey,
        organization_id: organizationId,
        label: hwid,
        meta: {
          hwid,
          hostname,
          app: "LocalSwiftWhisper",
          version: "2.1.0",
        },
      }),
    });

    let activationId = "";

    if (actRes.ok) {
      const actData = (await actRes.json()) as { id?: string };
      activationId = (actData.id || "").trim();
    } else {
      const errBody = await actRes.text().catch(() => "");
      const errLower = errBody.toLowerCase();

      // Si el producto en Polar no tiene límite de activaciones, validar directamente
      if (errLower.includes("activation limit")) {
        const valRes = await fetch(`${POLAR_API}/customer-portal/license-keys/validate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            key: licenseKey,
            organization_id: organizationId,
          }),
        });
        if (!valRes.ok) {
          return NextResponse.json(
            { status: "error", message: "La clave de licencia no es válida o fue revocada." },
            { status: 403 }
          );
        }
        const valData = (await valRes.json()) as { status?: string };
        if (valData.status !== "granted") {
          return NextResponse.json(
            { status: "error", message: "La licencia no está activa." },
            { status: 403 }
          );
        }
      } else if (actRes.status === 403 || actRes.status === 422) {
        // Reinstalación transparente en el mismo HWID si se alcanzó el límite
        const polarToken = (process.env.POLAR_ACCESS_TOKEN || "").trim();
        const existingId = await findExistingHwidActivation(
          polarToken,
          organizationId,
          licenseKey,
          hwid
        );
        if (!existingId) {
          return NextResponse.json(
            {
              status: "error",
              message:
                "Esta clave ya alcanzó su límite de PCs activos. Desactiva un equipo antiguo en Configuración para mover tu licencia.",
            },
            { status: 403 }
          );
        }
        activationId = existingId;
      } else if (actRes.status === 404 || actRes.status === 400) {
        return NextResponse.json(
          { status: "error", message: "La clave de licencia ingresada no existe o está revocada." },
          { status: 404 }
        );
      } else {
        return NextResponse.json(
          { status: "error", message: `Error al validar licencia (${actRes.status}).` },
          { status: 502 }
        );
      }
    }

    const certificate = signLicensePayload({
      v: 2,
      key: licenseKey,
      hwid,
      activation_id: activationId,
      plan: "lifetime",
      issued_at: Math.floor(Date.now() / 1000),
      expires_at: null,
    });

    return NextResponse.json({
      status: "success",
      message: "¡Licencia activada y vinculada a este equipo correctamente!",
      activation_id: activationId,
      certificate,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Network error";
    return NextResponse.json(
      { status: "error", message: `No se pudo contactar con el servidor de licencias: ${msg}` },
      { status: 502 }
    );
  }
}
