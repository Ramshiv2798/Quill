"use client";

import { useState, type ReactNode } from "react";

function inline(text: string) {
  const bits = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return bits.map((bit, index) => {
    if (bit.startsWith("`") && bit.endsWith("`") && bit.length > 2) {
      return <code key={index}>{bit.slice(1, -1)}</code>;
    }
    if (bit.startsWith("**") && bit.endsWith("**") && bit.length > 4) {
      return <strong key={index}>{bit.slice(2, -2)}</strong>;
    }
    return <span key={index}>{bit}</span>;
  });
}

function Prose({ text }: { text: string }) {
  const lines = text.split("\n");
  const nodes: ReactNode[] = [];
  let list: string[] = [];

  function flushList() {
    if (list.length === 0) return;
    nodes.push(
      <ul key={`list-${nodes.length}`}>
        {list.map((item, index) => (
          <li key={index}>{inline(item)}</li>
        ))}
      </ul>,
    );
    list = [];
  }

  lines.forEach((line, index) => {
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flushList();
    if (!line.trim()) return;
    if (line.startsWith("### ")) {
      nodes.push(<h3 key={index}>{inline(line.slice(4))}</h3>);
      return;
    }
    if (line.startsWith("## ")) {
      nodes.push(<h2 key={index}>{inline(line.slice(3))}</h2>);
      return;
    }
    nodes.push(<p key={index}>{inline(line)}</p>);
  });
  flushList();
  return <>{nodes}</>;
}

function CodeBlock({ source }: { source: string }) {
  const [copied, setCopied] = useState(false);
  const newline = source.indexOf("\n");
  const maybeLang = newline === -1 ? source : source.slice(0, newline);
  const hasLang = /^[a-zA-Z0-9#+.-]{1,20}$/.test(maybeLang.trim());
  const code = hasLang ? source.slice(newline + 1) : source;
  const label = hasLang ? maybeLang.trim() : "code";

  return (
    <figure className="codeblock">
      <figcaption>
        <span>{label}</span>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

export function MessageBody({ text }: { text: string }) {
  const parts = text.split("```");
  return (
    <div className="prose">
      {parts.map((part, index) =>
        index % 2 === 1 ? <CodeBlock key={index} source={part.replace(/^\n/, "")} /> : <Prose key={index} text={part} />,
      )}
    </div>
  );
}
