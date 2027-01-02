/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

const SALT_LENGTH = 16;
const NONCE_LENGTH = 12;
const TAG_LENGTH = 16;
const PBKDF2_ITERATIONS = 600_000;

const getSubtleCrypto = () => {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Enkripsi tidak tersedia. Buka halaman ini lewat HTTPS dengan browser terbaru.");
  }
  return globalThis.crypto.subtle;
};

const deriveKey = async (password: string, salt: Uint8Array<ArrayBuffer>, usage: "encrypt" | "decrypt") => {
  const subtle = getSubtleCrypto();
  const passwordKey = await subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITERATIONS },
    passwordKey,
    { name: "AES-GCM", length: 256 },
    false,
    [usage]
  );
};

export const encryptBytes = async (bytes: Uint8Array<ArrayBuffer>, password: string) => {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_LENGTH));
  const key = await deriveKey(password, salt, "encrypt");
  const ciphertext = new Uint8Array(await getSubtleCrypto().encrypt({ name: "AES-GCM", iv: nonce }, key, bytes));
  const encrypted = new Uint8Array(SALT_LENGTH + NONCE_LENGTH + ciphertext.length);
  encrypted.set(salt);
  encrypted.set(nonce, SALT_LENGTH);
  encrypted.set(ciphertext, SALT_LENGTH + NONCE_LENGTH);
  return encrypted;
};

export const decryptBytes = async (encrypted: Uint8Array<ArrayBuffer>, password: string) => {
  if (encrypted.length < SALT_LENGTH + NONCE_LENGTH + TAG_LENGTH) {
    throw new Error("Data ini tidak dienkripsi dengan password.");
  }
  const salt = encrypted.slice(0, SALT_LENGTH);
  const nonce = encrypted.slice(SALT_LENGTH, SALT_LENGTH + NONCE_LENGTH);
  const ciphertext = encrypted.subarray(SALT_LENGTH + NONCE_LENGTH);
  const key = await deriveKey(password, salt, "decrypt");
  try {
    return new Uint8Array(await getSubtleCrypto().decrypt({ name: "AES-GCM", iv: nonce }, key, ciphertext));
  } catch {
    throw new Error("Password salah, atau datanya rusak atau tidak dienkripsi.");
  }
};
