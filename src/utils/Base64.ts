/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import { Base64Mode } from "../types/DataTypes.ts";
import { decryptBytes, encryptBytes } from "./Encryption.ts";

const CHUNK_SIZE = 3 * 8192;
const DATA_URL_PREFIX = /^data:[^,]*;base64,/i;
const BASE64_FILE_EXTENSION = /(?<=.)\.(txt|b64|base64)$/i;

export const encodeBytes = (bytes: Uint8Array) => {
  const chunks: string[] = [];
  for (let start = 0; start < bytes.length; start += CHUNK_SIZE) {
    chunks.push(btoa(String.fromCharCode(...bytes.subarray(start, start + CHUNK_SIZE))));
  }
  return chunks.join("");
};

export const decodeBytes = (base64: string) => {
  const normalized = base64
    .trim()
    .replace(DATA_URL_PREFIX, "")
    .replace(/\s+/g, "")
    .replaceAll("-", "+")
    .replaceAll("_", "/");
  let binary: string;
  try {
    binary = atob(normalized);
  } catch {
    throw new Error("Isinya bukan Base64 yang valid.");
  }
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

const readText = (bytes: Uint8Array) => {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("Hasil decode bukan teks. Simpan Base64-nya ke file, lalu decode lewat pilihan File.");
  }
};

export const convertText = (text: string, mode: Base64Mode) =>
  mode === "encode" ? encodeBytes(new TextEncoder().encode(text)) : readText(decodeBytes(text));

export const convertTextWithPassword = async (text: string, mode: Base64Mode, password: string) =>
  mode === "encode"
    ? encodeBytes(await encryptBytes(new TextEncoder().encode(text), password))
    : readText(await decryptBytes(decodeBytes(text), password));

export const convertFile = async (file: File, mode: Base64Mode, password = "") => {
  if (mode === "encode") {
    const bytes = new Uint8Array(await file.arrayBuffer());
    return new Blob([encodeBytes(password ? await encryptBytes(bytes, password) : bytes)], { type: "text/plain" });
  }
  const bytes = decodeBytes(await file.text());
  return new Blob([password ? await decryptBytes(bytes, password) : bytes], { type: "application/octet-stream" });
};

export const getDefaultFileName = (fileName: string, mode: Base64Mode) => {
  if (mode === "encode") {
    return `${fileName}.txt`;
  }
  return BASE64_FILE_EXTENSION.test(fileName) ? fileName.replace(BASE64_FILE_EXTENSION, "") : `${fileName}.decoded`;
};
