/************************
 * Made by [MR Ferry™]  *
 * on Januari 2027      *
 ************************/

import React from "react";

interface OptionToggleProps<T extends string> {
  readonly legend: string;
  readonly name: string;
  readonly options: readonly { readonly value: T; readonly label: string }[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}

export function OptionToggle<T extends string>({ legend, name, options, value, onChange }: OptionToggleProps<T>) {
  return (
    <fieldset className="b64-toggle">
      <legend>{legend}</legend>
      <div className="b64-options">
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
