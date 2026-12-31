const CRED_KEY = "tunduk_faceid_cred";

function toBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let str = "";
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(base64url) {
  const base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const bin = atob(base64 + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function randomChallenge(len = 32) {
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  return buf;
}

export async function isFaceIdSupported() {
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

export function hasFaceIdCredential() {
  try {
    return Boolean(localStorage.getItem(CRED_KEY));
  } catch {
    return false;
  }
}

export async function registerFaceId() {
  const cred = await navigator.credentials.create({
    publicKey: {
      challenge: randomChallenge(),
      rp: {
        name: "Tunduk",
        id: window.location.hostname,
      },
      user: {
        id: new TextEncoder().encode("tunduk-local-user"),
        name: "user@tunduk.kg",
        displayName: "Tunduk",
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
    },
  });

  if (!cred) throw new Error("No credential created");
  try {
    localStorage.setItem(CRED_KEY, toBase64Url(cred.rawId));
  } catch {
    // Ignore storage errors in private mode
  }
  return true;
}

export async function authenticateWithFaceId() {
  const supported = await isFaceIdSupported();
  if (!supported) {
    return { ok: false, reason: "unsupported" };
  }

  let savedId = null;
  try {
    savedId = localStorage.getItem(CRED_KEY);
  } catch {
    savedId = null;
  }

  try {
    if (!savedId) {
      await registerFaceId();
      return { ok: true };
    }

    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge: randomChallenge(),
        allowCredentials: [
          {
            id: fromBase64Url(savedId),
            type: "public-key",
            transports: ["internal"],
          },
        ],
        userVerification: "required",
        timeout: 60000,
      },
    });

    if (!assertion) return { ok: false, reason: "cancelled" };
    return { ok: true };
  } catch (err) {
    if (err?.name === "InvalidStateError" || err?.name === "NotFoundError") {
      // Stored credential is no longer valid on this device; clear and re-register
      try {
        localStorage.removeItem(CRED_KEY);
      } catch {}
      try {
        await registerFaceId();
        return { ok: true };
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
