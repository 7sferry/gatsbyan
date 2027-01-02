/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";
import { Base64Options } from "../../types/DataTypes.ts";
import { convertText, convertTextWithPassword } from "../../utils/Base64.ts";

const PASSWORD_DELAY_MS = 300;

interface Conversion {
  readonly result?: string;
  readonly error?: string;
}

interface PasswordConversion extends Base64Options, Conversion {
  readonly text: string;
}

const getConversion = (text: string, { mode, password }: Base64Options): Conversion | undefined => {
  if (!text) {
    return {};
  }
  if (password) {
    return undefined;
  }
  try {
    return { result: convertText(text, mode) };
  } catch (error) {
    return { error: (error as Error).message };
  }
};

const getPasswordConversion = async (text: string, { mode, password }: Base64Options): Promise<PasswordConversion> => {
  try {
    return { text, mode, password, result: await convertTextWithPassword(text, mode, password) };
  } catch (error) {
    return { text, mode, password, error: (error as Error).message };
  }
};

export function TextConverter({ mode, password }: Base64Options) {
  const [text, setText] = React.useState("");
  const [passwordConversion, setPasswordConversion] = React.useState<PasswordConversion>();

  React.useEffect(() => {
    if (!text || !password) {
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      const conversion = await getPasswordConversion(text, { mode, password });
      if (!cancelled) {
        setPasswordConversion(conversion);
      }
    }, PASSWORD_DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text, mode, password]);

  const plainConversion = React.useMemo(() => getConversion(text, { mode, password }), [text, mode, password]);
  const isCurrent =
    passwordConversion?.text === text && passwordConversion.mode === mode && passwordConversion.password === password;
  const conversion = plainConversion ?? (isCurrent ? passwordConversion : undefined);
  const { result, error } = conversion ?? {};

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
      {!conversion && <p role="status">Memproses...</p>}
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
