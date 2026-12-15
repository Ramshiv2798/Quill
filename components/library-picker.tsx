"use client";

import { useEffect, useState } from "react";
import { libraryOptions } from "../lib/courses";

export function LibraryPicker({
  languageId,
  onAdd,
}: {
  languageId: string;
  onAdd: (snippet: string) => void;
}) {
  const options = libraryOptions(languageId);
  const [id, setId] = useState(options[0]?.id ?? "");

  useEffect(() => {
    setId(libraryOptions(languageId)[0]?.id ?? "");
  }, [languageId]);

  const selected = options.find((item) => item.id === id) ?? options[0];

  return (
    <div className="lib-add">
      <label className="select">
        Library
        <select value={selected?.id ?? ""} onChange={(event) => setId(event.target.value)}>
          {options.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <button type="button" className="ghost" onClick={() => selected && onAdd(selected.code)} disabled={!selected}>
        Add library
      </button>
      {selected ? <p className="aside-note">{selected.blurb}</p> : null}
    </div>
  );
}
