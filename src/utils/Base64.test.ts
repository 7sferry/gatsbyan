/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import { describe, expect, test } from "bun:test";
import {
  convertFile,
  convertText,
  convertTextWithPassword,
  decodeBytes,
  encodeBytes,
  getDefaultFileName,
} from "./Base64.ts";

describe("convertText", () => {
  test.each([
    ["Hello, World!", "SGVsbG8sIFdvcmxkIQ=="],
    ["halo 👋 é", "aGFsbyDwn5GLIMOp"],
    ["", ""],
  ])("converts %p to %p and back", (text, base64) => {
    expect(convertText(text, "encode")).toBe(base64);
    expect(convertText(base64, "decode")).toBe(text);
  });

  test.each([
    ["line breaks", "SGVsbG8s\r\nIFdvcmxkIQ==\n"],
    ["no padding", "SGVsbG8sIFdvcmxkIQ"],
    ["a data url", "data:text/plain;charset=utf-8;base64,SGVsbG8sIFdvcmxkIQ=="],
  ])("decodes base64 with %s", (_description, base64) => {
    expect(convertText(base64, "decode")).toBe("Hello, World!");
  });

  test("decodes url-safe base64", () => {
    expect(Array.from(decodeBytes("-_-_"))).toEqual(Array.from(decodeBytes("+/+/")));
  });

  test("rejects invalid base64", () => {
    expect(() => convertText("not base64!", "decode")).toThrow("Isinya bukan Base64 yang valid.");
  });

  test("rejects base64 of binary data", () => {
    expect(() => convertText("/9j/4A==", "decode")).toThrow("Hasil decode bukan teks.");
  });
});

describe("convertTextWithPassword", () => {
  test("decodes an encrypted text with its password", async () => {
    const base64 = await convertTextWithPassword("halo 👋", "encode", "rahasia");

    expect(decodeBytes(base64).length).toBe(16 + 12 + 9 + 16);
    expect(await convertTextWithPassword(base64, "decode", "rahasia")).toBe("halo 👋");
  });
});

describe("encodeBytes", () => {
  test("matches the native encoder for data longer than one chunk", () => {
    const bytes = Uint8Array.from({ length: 100_000 }, (_value, i) => (i * 7) % 256);
    const base64 = encodeBytes(bytes);

    expect(base64 === Buffer.from(bytes).toString("base64")).toBe(true);
    expect(Buffer.from(decodeBytes(base64)).equals(Buffer.from(bytes))).toBe(true);
  });
});

describe("convertFile", () => {
  const bytes = new Uint8Array([0, 255, 128, 10, 13]);

  test("encodes a binary file to base64 text", async () => {
    const blob = await convertFile(new File([bytes], "photo.png"), "encode");

    expect(await blob.text()).toBe("AP+ACg0=");
  });

  test("decodes a base64 file to its original bytes", async () => {
    const blob = await convertFile(new File(["AP+ACg0=\n"], "photo.png.txt"), "decode");

    expect(Array.from(new Uint8Array(await blob.arrayBuffer()))).toEqual(Array.from(bytes));
  });

  test("restores an encrypted file with its password", async () => {
    const encrypted = await convertFile(new File([bytes], "photo.png"), "encode", "rahasia");
    const decrypted = await convertFile(new File([encrypted], "photo.png.txt"), "decode", "rahasia");

    expect((await encrypted.text()) === "AP+ACg0=").toBe(false);
    expect(Array.from(new Uint8Array(await decrypted.arrayBuffer()))).toEqual(Array.from(bytes));
  });

  test("rejects a file without valid base64", async () => {
    const message = await convertFile(new File(["not base64!"], "a.txt"), "decode").catch((error) => error.message);

    expect(message).toBe("Isinya bukan Base64 yang valid.");
  });
});

describe("getDefaultFileName", () => {
  test.each([
    ["photo.png", "encode", "photo.png.txt"],
    ["photo.png.txt", "decode", "photo.png"],
    ["photo.png.B64", "decode", "photo.png"],
    ["photo", "decode", "photo.decoded"],
    [".txt", "decode", ".txt.decoded"],
  ] as const)("names %p after %s as %p", (fileName, mode, expected) => {
    expect(getDefaultFileName(fileName, mode)).toBe(expected);
  });
});
