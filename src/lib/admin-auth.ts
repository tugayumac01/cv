import { createHmac, timingSafeEqual } from "node:crypto";
import { compareSync } from "bcryptjs";

const SESSION_NAME = "admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function getSecret(): string {
  return process.env.ADMIN_AUTH_SECRET ?? "change-me-admin-auth-secret";
}

export function getSessionName(): string {
  return SESSION_NAME;
}

export function getSessionMaxAge(): number {
  return SESSION_MAX_AGE_SECONDS;
}

export function isPasswordValid(password: string): boolean {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) {
    try {
      return compareSync(password, hash);
    } catch {
      return false;
    }
  }

  const configured = process.env.ADMIN_PANEL_PASSWORD;
  if (!configured) {
    return false;
  }
  return configured === password;
}

export function createSessionToken(now = Date.now()): string {
  const payload = String(now);
  const signature = createHmac("sha256", getSecret()).update(payload).digest("hex");
  return `${payload}.${signature}`;
}

export function verifySessionToken(token?: string): boolean {
  if (!token) {
    return false;
  }

  const [payload, signature] = token.split(".");
  if (!payload || !signature) {
    return false;
  }

  const expected = createHmac("sha256", getSecret()).update(payload).digest("hex");
  const ok = timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!ok) {
    return false;
  }

  const issuedAt = Number(payload);
  if (!Number.isFinite(issuedAt)) {
    return false;
  }

  const ageSeconds = (Date.now() - issuedAt) / 1000;
  return ageSeconds >= 0 && ageSeconds < SESSION_MAX_AGE_SECONDS;
}
