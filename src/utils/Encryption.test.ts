/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import { createDecipheriv, pbkdf2Sync } from "node:crypto";
import { describe, expect, test } from "bun:test";
import { decryptBytes, encryptBytes } from "./Encryption.ts";

const PASSWORD = "rahasia 🔑";
const bytes = new Uint8Array([0, 255, 128, 10, 13]);

const getErrorMessage = (promise: Promise<unknown>) =>
  promise.then(
    () => undefined,
    (error) => error.message
  );

describe("encryption", () => {
  test("decrypts to the original bytes with the same password", async () => {
    const decrypted = await decryptBytes(await encryptBytes(bytes, PASSWORD), PASSWORD);

    expect(Array.from(decrypted)).toEqual(Array.from(bytes));
  });

  test("uses a new salt and nonce every time", async () => {
    const first = Buffer.from(await encryptBytes(bytes, PASSWORD));
    const second = Buffer.from(await encryptBytes(bytes, PASSWORD));

    expect(first.subarray(0, 16).equals(second.subarray(0, 16))).toBe(false);
    expect(first.subarray(16, 28).equals(second.subarray(16, 28))).toBe(false);
    expect(first.subarray(28).equals(second.subarray(28))).toBe(false);
  });

  test("stores salt, nonce, ciphertext and tag of aes-256-gcm with a pbkdf2 key", async () => {
    const encrypted = Buffer.from(await encryptBytes(bytes, PASSWORD));
    const key = pbkdf2Sync(PASSWORD, encrypted.subarray(0, 16), 600_000, 32, "sha256");
    const decipher = createDecipheriv("aes-256-gcm", key, encrypted.subarray(16, 28));
    decipher.setAuthTag(encrypted.subarray(-16));

    const decrypted = Buffer.concat([decipher.update(encrypted.subarray(28, -16)), decipher.final()]);

    expect(Array.from(decrypted)).toEqual(Array.from(bytes));
  });

  test("rejects a wrong password", async () => {
    const encrypted = await encryptBytes(bytes, PASSWORD);

    expect(await getErrorMessage(decryptBytes(encrypted, "salah"))).toBe(
      "Password salah, atau datanya rusak atau tidak dienkripsi."
    );
  });

  test("rejects changed data", async () => {
    const encrypted = await encryptBytes(bytes, PASSWORD);
    encrypted[28] ^= 1;

    expect(await getErrorMessage(decryptBytes(encrypted, PASSWORD))).toBe(
      "Password salah, atau datanya rusak atau tidak dienkripsi."
    );
  });

  test("rejects data too short to be encrypted", async () => {
    expect(await getErrorMessage(decryptBytes(bytes, PASSWORD))).toBe("Data ini tidak dienkripsi dengan password.");
  });
});
