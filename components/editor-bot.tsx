"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useRef, useState, type FormEvent } from "react";
import type { Coach, Level } from "../lib/curriculum";
import { MessageBody } from "./message";

function textOf(parts: { type: string; text?: string }[]): string {
  return parts.map((part) => (part.type === "text" ? part.text ?? "" : "")).join("");
}

export function EditorBot({
  languageId,
  languageName,
  topicId,
  topicTitle,
  level,
  coach,
  code,
  output,
}: {
  languageId: string;
  languageName: string;
  topicId: string;
  topicTitle: string;
  level: Level;
  coach: Coach;
  code: string;
  output: string;
}) {
  const { messages, sendMessage, status, stop, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [draft, setDraft] = useState("");
  const context = useRef({ language: languageId, level, mode: "learn" as const, coach, code, topicId });
  context.current = { language: languageId, level, mode: "learn", coach, code, topicId };
  const busy = status === "submitted" || status === "streaming";

  function ask(text: string, nextCoach: Coach = coach) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const consoleNote = output.trim() ? `\n\nLatest console:\n${output.slice(0, 2000)}` : "";
    sendMessage(
      { text: `${trimmed}${consoleNote}` },
      { body: { ...context.current, coach: nextCoach, code } },
    );
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    ask(draft);
    setDraft("");
  }

  return (
    <aside className="bot">
      <div className="section-row">
        <div>
          <p className="eyebrow">AI bot</p>
          <h2>Quill</h2>
        </div>
        <button type="button" className="ghost" onClick={() => setMessages([])}>
          Clear
        </button>
      </div>
      <p className="aside-note">Watching {topicTitle} in {languageName}. It can see the editor and the last run.</p>
      <div className="bot-chips">
        <button type="button" onClick={() => ask(`Give me a hint for ${topicTitle}. Do not show the full solution.`, "guide")}>
          Hint
        </button>
        <button type="button" onClick={() => ask(`Explain the code in my editor for ${topicTitle}.`)}>
          Explain
        </button>
        <button type="button" onClick={() => ask(`My ${languageName} solution for ${topicTitle} is wrong. Help me find the bug.`, "guide")}>
          Debug
        </button>
      </div>
      <div className="bot-thread">
        {messages.length === 0 ? (
          <p className="aside-note">Ask for a hint, an explanation, or a correction. Quill answers in {languageName}.</p>
        ) : (
          messages.map((message) => (
            <article key={message.id} className={message.role === "user" ? "bubble mine" : "bubble"}>
              <p className="who">{message.role === "user" ? "You" : "Quill"}</p>
              <MessageBody text={textOf(message.parts)} />
            </article>
          ))
        )}
        {busy ? <p className="pending">Quill is writing…</p> : null}
        {error ? <p className="error">Quill couldn&apos;t finish that reply. Try again.</p> : null}
      </div>
      <form className="bot-form" onSubmit={onSubmit}>
        <label className="sr" htmlFor="bot-ask">
          Ask Quill
        </label>
        <textarea
          id="bot-ask"
          rows={3}
          value={draft}
          placeholder={`Ask about this ${languageName} code`}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSubmit(event);
            }
          }}
        />
        {busy ? (
          <button type="button" onClick={() => stop()}>
            Stop
          </button>
        ) : (
          <button type="submit" disabled={!draft.trim()}>
            Ask
          </button>
        )}
      </form>
    </aside>
  );
}
