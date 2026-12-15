"use client";

import { useState } from "react";
import { snippetFor } from "../lib/curriculum";

const steps = [
  {
    lo: "0",
    hi: "4",
    mid: "—",
    value: "—",
    note: "Sorted array: 1, 3, 4, 7, 9. Target is 7. The window is the whole array, indexes 0 through 4.",
  },
  {
    lo: "0",
    hi: "4",
    mid: "2",
    value: "4",
    note: "The middle is (0 + 4) / 2 = 2. The value is 4. 4 is smaller than 7, so discard the left half, including this middle.",
  },
  {
    lo: "3",
    hi: "4",
    mid: "3",
    value: "7",
    note: "The window is now 3 through 4. The middle is (3 + 4) / 2 = 3. The value is 7. Stop. The index is 3.",
  },
];

export function LogicTrace({ languageId, fence }: { languageId: string; fence: string }) {
  const [step, setStep] = useState(0);
  const current = steps[step];

  return (
    <div className="trace">
      <div className="trace-head">
        <h2>Binary search</h2>
        <p>The same algorithm, stepped by hand. The syntax follows the language. The window does not.</p>
      </div>
      <pre className="trace-code">
        <code>{snippetFor(languageId, "binary-search")}</code>
      </pre>
      <div className="trace-meters">
        <div>
          <span>lo</span>
          <strong>{current.lo}</strong>
        </div>
        <div>
          <span>hi</span>
          <strong>{current.hi}</strong>
        </div>
        <div>
          <span>mid</span>
          <strong>{current.mid}</strong>
        </div>
        <div>
          <span>value</span>
          <strong>{current.value}</strong>
        </div>
      </div>
      <p className="trace-note">{current.note}</p>
      <div className="trace-nav">
        <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
          Back
        </button>
        <span>
          {step + 1} / {steps.length}
          <em> {fence}</em>
        </span>
        <button
          type="button"
          onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
          disabled={step === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}
