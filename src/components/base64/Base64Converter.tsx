/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";
import { Base64Mode, Base64Source } from "../../types/DataTypes.ts";
import { FileConverter } from "./FileConverter.tsx";
import { OptionToggle } from "./OptionToggle.tsx";
import { TextConverter } from "./TextConverter.tsx";
import "../value-averaging/ValueAveraging.css";
import "./Base64Converter.css";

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

  return (
    <div className="vca-wrapper">
      <div className="vca-card">
        <OptionToggle legend="Proses" name="base64Mode" options={MODES} value={mode} onChange={setMode} />
        <OptionToggle legend="Sumber" name="base64Source" options={SOURCES} value={source} onChange={setSource} />
        <div hidden={source !== "text"}>
          <TextConverter mode={mode} />
        </div>
        <div hidden={source !== "file"}>
          <FileConverter mode={mode} />
        </div>
      </div>
    </div>
  );
}
