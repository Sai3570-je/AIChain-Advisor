const encoder = new TextEncoder();
const decoder = new TextDecoder();
const secret = "AIChainAdvisor::client-demo-key";

async function getKey() {
  if (!(window.crypto?.subtle)) {
    return null;
  }
  const rawKey = encoder.encode(secret.padEnd(32, "0").slice(0, 32));
  return window.crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["encrypt", "decrypt"]);
}

export async function encryptPayload(payload: unknown): Promise<string> {
  const json = JSON.stringify(payload);

  const cryptoKey = await getKey();
  if (!cryptoKey) {
    return btoa(json);
  }

  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv
    },
    cryptoKey,
    encoder.encode(json)
  );

  const buffer = new Uint8Array(iv.byteLength + encrypted.byteLength);
  buffer.set(iv, 0);
  buffer.set(new Uint8Array(encrypted), iv.byteLength);

  return btoa(String.fromCharCode(...buffer));
}

export async function decryptPayload(cipherText: string): Promise<unknown> {
  const cryptoKey = await getKey();
  if (!cryptoKey) {
    return JSON.parse(atob(cipherText));
  }

  const bytes = Uint8Array.from(atob(cipherText), (char) => char.charCodeAt(0));
  const iv = bytes.slice(0, 12);
  const data = bytes.slice(12);

  const decryptedBuffer = await window.crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv
    },
    cryptoKey,
    data
  );

  return JSON.parse(decoder.decode(decryptedBuffer));
}
