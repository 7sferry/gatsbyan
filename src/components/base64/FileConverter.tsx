/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";
import { Base64Options } from "../../types/DataTypes.ts";
import { convertFile, getDefaultFileName } from "../../utils/Base64.ts";
import { downloadBlob } from "../../utils/DownloadUtils.ts";

interface ConversionFailure extends Base64Options {
  readonly message: string;
}

export function FileConverter({ mode, password }: Base64Options) {
  const [file, setFile] = React.useState<File>();
  const [fileName, setFileName] = React.useState("");
  const [converting, setConverting] = React.useState(false);
  const [failure, setFailure] = React.useState<ConversionFailure>();

  const defaultFileName = file && getDefaultFileName(file.name, mode);

  const selectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0]);
    setFailure(undefined);
  };

  const download = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!file || !defaultFileName) {
      return;
    }
    setConverting(true);
    setFailure(undefined);
    try {
      downloadBlob(await convertFile(file, mode, password), fileName.trim() || defaultFileName);
    } catch (error) {
      setFailure({ mode, password, message: (error as Error).message });
    } finally {
      setConverting(false);
    }
  };

  return (
    <form onSubmit={download}>
      <div className="vca-field">
        <label htmlFor="base64File">{mode === "encode" ? "File" : "File berisi Base64"}</label>
        <input id="base64File" type="file" disabled={converting} onChange={selectFile} />
      </div>
      <div className="vca-field">
        <label htmlFor="base64FileName">Nama file hasil</label>
        <input
          id="base64FileName"
          type="text"
          autoComplete="off"
          placeholder={defaultFileName}
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
        />
      </div>
      {failure?.mode === mode && failure.password === password && (
        <p className="b64-error" role="alert">
          {failure.message}
        </p>
      )}
      <div className="vca-buttons">
        <button className="vca-btn vca-btn-calculate" type="submit" disabled={!file || converting}>
          {converting ? "Memproses..." : "Download"}
        </button>
      </div>
    </form>
  );
}
