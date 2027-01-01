/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";
import { Base64Mode } from "../../types/DataTypes.ts";
import { convertText } from "../../utils/Base64.ts";

const getConversion = (text: string, mode: Base64Mode) => {
  try {
    return { result: convertText(text, mode) };
  } catch (error) {
    return { error: (error as Error).message };
  }
};

export function TextConverter({ mode }: { readonly mode: Base64Mode }) {
  const [text, setText] = React.useState("");
  const { result, error } = React.useMemo(() => getConversion(text, mode), [text, mode]);

  return (
    <>
      <div className="vca-field">
        <label htmlFor="base64Text">{mode === "encode" ? "Teks" : "Base64"}</label>
        <textarea
          id="base64Text"
          className="b64-text"
          rows={6}
          spellCheck={false}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      {error && (
        <p className="b64-error" role="alert">
          {error}
        </p>
      )}
      {result && (
        <output className="vca-result b64-result" htmlFor="base64Text">
          {result}
        </output>
      )}
    </>
  );
}
