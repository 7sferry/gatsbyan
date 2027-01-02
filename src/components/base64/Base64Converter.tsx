/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";
import { Base64Mode, Base64Source } from "../../types/DataTypes.ts";
import MySvg from "../MySvg.tsx";
import { FileConverter } from "./FileConverter.tsx";
import { OptionToggle } from "./OptionToggle.tsx";
import { TextConverter } from "./TextConverter.tsx";
import "../value-averaging/ValueAveraging.css";
import "./Base64Converter.css";

const EYE_PATH =
  "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z";
const EYE_OFF_PATH =
  "M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z";

const MODES = [
  { value: "encode", label: "Encode" },
  { value: "decode", label: "Decode" },
] as const;

const SOURCES = [
  { value: "text", label: "Teks" },
  { value: "file", label: "File" },
] as const;

export function Base64Converter() {
  const [mode, setMode] = React.useState<Base64Mode>("encode");
  const [source, setSource] = React.useState<Base64Source>("text");
  const [password, setPassword] = React.useState("");
  const [passwordVisible, setPasswordVisible] = React.useState(false);

  return (
    <div className="vca-wrapper">
      <div className="vca-card">
        <OptionToggle legend="Proses" name="base64Mode" options={MODES} value={mode} onChange={setMode} />
        <OptionToggle legend="Sumber" name="base64Source" options={SOURCES} value={source} onChange={setSource} />
        <div className="vca-field">
          <label htmlFor="base64Password">Password (opsional)</label>
          <div className="b64-password">
            <input
              id="base64Password"
              type={passwordVisible ? "text" : "password"}
              autoComplete="new-password"
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby="base64PasswordHint"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              aria-label={passwordVisible ? "Sembunyikan password" : "Tampilkan password"}
              aria-controls="base64Password"
              onClick={() => setPasswordVisible(!passwordVisible)}
            >
              <MySvg viewBox="0 0 24 24" path={passwordVisible ? EYE_OFF_PATH : EYE_PATH} />
            </button>
          </div>
          <div className="vca-suffix" id="base64PasswordHint">
            {mode === "encode"
              ? "Isi untuk mengenkripsi dengan AES-GCM sebelum di-encode."
              : "Isi kalau datanya dienkripsi dengan password."}
          </div>
        </div>
        <div hidden={source !== "text"}>
          <TextConverter mode={mode} password={password} />
        </div>
        <div hidden={source !== "file"}>
          <FileConverter mode={mode} password={password} />
        </div>
      </div>
    </div>
  );
}
