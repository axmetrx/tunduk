// WebAuthn / Passkeys модуль с абстракцией под бэкенд и локальным демо-режимом.
const CRED_KEY = "tunduk_passkey_id";

function toBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(base64url) {
  const base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const bin = atob(base64 + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function randomBytes(len = 32) {
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return arr;
}

// Адаптер бэкенда: по умолчанию работает локально, легко заменяется на fetch('/api/webauthn/...')
export const localWebAuthnAdapter = {
  async getRegistrationOptions() {
    return {
      challenge: randomBytes(32),
      rp: { name: "Тундук", id: window.location.hostname },
      user: {
        id: new TextEncoder().encode("tunduk-user-20612200501055"),
        name: "tolonov.a@tunduk.kg",
        displayName: "Толонов А.",
      },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 },
      ],
      authenticatorSelection: {
        authenticatorAttachment: "platform",
        userVerification: "required",
        residentKey: "preferred",
      },
      timeout: 60000,
    };
  },

  async verifyRegistration(credential) {
    try {
      localStorage.setItem(CRED_KEY, toBase64Url(credential.rawId));
    } catch {}
    return { verified: true };
  },

  async getAuthenticationOptions(savedId) {
    return {
      challenge: randomBytes(32),
      allowCredentials: savedId
        ? [{ id: fromBase64Url(savedId), type: "public-key", transports: ["internal"] }]
        : [],
      userVerification: "required",
      timeout: 60000,
    };
  },

  async verifyAuthentication(assertion) {
    return { verified: Boolean(assertion && assertion.rawId) };
  },
};

export async function isPlatformBiometricAvailable() {
  if (typeof window === "undefined" || !window.PublicKeyCredential) return false;
  if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== "function") {
    return false;
  }
  try {
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}

export function hasPasskey() {
  try {
    return Boolean(localStorage.getItem(CRED_KEY));
  } catch {
    return false;
  }
}

export async function registerPasskey(adapter = localWebAuthnAdapter) {
  const publicKey = await adapter.getRegistrationOptions();
  const credential = await navigator.credentials.create({ publicKey });
  if (!credential) throw new Error("Registration cancelled");
  return adapter.verifyRegistration(credential);
}

export async function authenticateWithPasskey(adapter = localWebAuthnAdapter) {
  const available = await isPlatformBiometricAvailable();
  if (!available) {
    return { ok: false, reason: "unsupported" };
  }

  let savedId = null;
  try {
    savedId = localStorage.getItem(CRED_KEY);
  } catch {}

  try {
    if (!savedId) {
      const reg = await registerPasskey(adapter);
      return { ok: Boolean(reg.verified) };
    }

    const publicKey = await adapter.getAuthenticationOptions(savedId);
    const assertion = await navigator.credentials.get({ publicKey });
    if (!assertion) return { ok: false, reason: "cancelled" };

    const res = await adapter.verifyAuthentication(assertion);
    return { ok: Boolean(res.verified) };
  } catch (err) {
    if (err?.name === "InvalidStateError" || err?.name === "NotFoundError") {
      try { localStorage.removeItem(CRED_KEY); } catch {}
      try {
        const reg = await registerPasskey(adapter);
        return { ok: Boolean(reg.verified) };
      } catch (retryErr) {
        return {
          ok: false,
          reason: retryErr?.name === "NotAllowedError" ? "cancelled" : "error",
        };
      }
    }
    if (err?.name === "NotAllowedError" || err?.name === "AbortError") {
      return { ok: false, reason: "cancelled" };
    }
    return { ok: false, reason: "error" };
  }
}
