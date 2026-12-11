import crypto from "node:crypto";

export interface LicenseCertificatePayload {
  v: 2;
  key: string;
  hwid: string;
  activation_id: string;
  plan: "lifetime" | "owner_lifetime";
  issued_at: number;
  expires_at: number | null;
}

function loadEd25519PrivateKey(): crypto.KeyObject {
  const raw = (process.env.LSW_ED25519_PRIVATE_KEY || "").trim();
  if (!raw) {
    throw new Error("LSW_ED25519_PRIVATE_KEY is not configured.");
  }

  let pem = raw.replace(/\\n/g, "\n");
  if (!pem.includes("BEGIN PRIVATE KEY")) {
    pem = Buffer.from(raw, "base64").toString("utf8");
  }
  return crypto.createPrivateKey({ key: pem, format: "pem" });
}

export function signLicensePayload(payload: LicenseCertificatePayload): {
  payload_b64: string;
  signature_b64: string;
} {
  const privKey = loadEd25519PrivateKey();
  const payload_b64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature_b64 = crypto
    .sign(null, Buffer.from(payload_b64, "utf8"), privKey)
    .toString("base64");
  return { payload_b64, signature_b64 };
}
