"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  buggyExamples,
  languages,
  levels,
  snippetFor,
  topics,
  type Coach,
  type Level,
  type Mode,
  type Topic,
} from "../lib/curriculum";
import { inspect } from "../lib/checker";
import { insertLibrary } from "../lib/courses";
import { InstallApp } from "./install-app";
import { LibraryPicker } from "./library-picker";
import { MessageBody } from "./message";
import { Practice } from "./practice";
import { LogicTrace } from "./trace";

type Panel = "library" | "tutor" | "bench";
type BenchTab = "pad" | "trace";

function LessonList({
  items,
  topicId,
  onSelect,
  onTeach,
  onQuiz,
}: {
  items: Topic[];
  topicId: string;
  onSelect: (id: string) => void;
  onTeach: (item: Topic) => void;
  onQuiz: (item: Topic) => void;
}) {
  return (
    <ul className="topics">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className={item.id === topicId ? "topic on" : "topic"}
            onClick={() => onSelect(item.id)}
          >
            <strong>{item.title}</strong>
            <span>{item.summary}</span>
          </button>
          <div className="topic-actions">
            <button type="button" onClick={() => onTeach(item)}>
              Teach
            </button>
            <button type="button" onClick={() => onQuiz(item)}>
              Quiz
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function textOf(parts: { type: string; text?: string }[]): string {
  return parts.map((part) => (part.type === "text" ? part.text ?? "" : "")).join("");
}

export function Studio() {
  const { messages, sendMessage, status, stop, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [languageId, setLanguageId] = useState("python");
  const [level, setLevel] = useState<Level>("beginner");
  const [mode, setMode] = useState<Mode>("learn");
  const [coach, setCoach] = useState<Coach>("show");
  const [topicId, setTopicId] = useState("binary-search");
  const [code, setCode] = useState(buggyExamples.python);
  const [intent, setIntent] = useState("Return the average of the numbers.");
  const [input, setInput] = useState("");
  const [panel, setPanel] = useState<Panel>("tutor");
  const [view, setView] = useState<"tutor" | "practice">("tutor");
  const [bench, setBench] = useState<BenchTab>("pad");
  const [ai, setAi] = useState<boolean | null>(null);
  const [model, setModel] = useState("");
  const threadRef = useRef<HTMLDivElement>(null);
  const draft = useRef({ language: languageId, level, mode, coach, code, topicId });

  const language = languages.find((item) => item.id === languageId) ?? languages[0];
  const topic = topics.find((item) => item.id === topicId) ?? topics.find((item) => item.id === "binary-search") ?? topics[0];
  const dsaLessons = topics.filter((item) => item.track === "dsa");
  const aiLessons = topics.filter((item) => item.track === "ai");
  const basicLessons = topics.filter((item) => item.track === "basics");
  const findings = useMemo(() => inspect(code, languageId), [code, languageId]);
  const busy = status === "submitted" || status === "streaming";

  draft.current = { language: languageId, level, mode, coach, code, topicId };

  useEffect(() => {
    const saved = localStorage.getItem("quill-desk");
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Partial<{
        languageId: string;
        level: Level;
        mode: Mode;
        coach: Coach;
        topicId: string;
        code: string;
      }>;
      if (parsed.languageId) setLanguageId(parsed.languageId);
      if (parsed.level) setLevel(parsed.level);
      if (parsed.mode) setMode(parsed.mode);
      if (parsed.coach) setCoach(parsed.coach);
      if (parsed.topicId) setTopicId(parsed.topicId);
      if (typeof parsed.code === "string") setCode(parsed.code);
    } catch {
      localStorage.removeItem("quill-desk");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "quill-desk",
      JSON.stringify({ languageId, level, mode, coach, topicId, code }),
    );
  }, [languageId, level, mode, coach, topicId, code]);

  useEffect(() => {
    fetch("/api/status")
      .then((response) => response.json())
      .then((body: { ai: boolean; model: string }) => {
        setAi(body.ai);
        setModel(body.model);
      })
      .catch(() => setAi(false));
  }, []);

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  function ask(text: string, extra?: Partial<typeof draft.current>) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    sendMessage({ text: trimmed }, { body: { ...draft.current, ...extra } });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    ask(input);
    setInput("");
  }

  return (
    <div className="desk">
      <header className="topbar">
        <div className="brand">
          <span className="mark" aria-hidden>
            Q
          </span>
          <div>
            <p className="eyebrow">Code tutor</p>
            <h1>Quill</h1>
          </div>
        </div>
        <p className="tagline">Data structures and algorithms in any language, and a friend who corrects your code.</p>
        <div className="segmented view-switch" role="group" aria-label="Workspace">
          <button type="button" className={view === "tutor" ? "on" : ""} onClick={() => setView("tutor")}>
            Tutor
          </button>
          <button type="button" className={view === "practice" ? "on" : ""} onClick={() => setView("practice")}>
            Editor
          </button>
        </div>
        <div className="top-meta">
          <InstallApp />
          <span className={ai ? "pill live" : "pill"}>
            {ai === null ? "Checking the model" : ai ? "Live model" : "Built-in desk"}
          </span>
          {ai && model ? <span className="model">{model}</span> : null}
        </div>
      </header>

      {view === "practice" ? (
        <Practice
          languageId={languageId}
          topicId={topicId}
          level={level}
          coach={coach}
          onLanguage={setLanguageId}
          onTopic={setTopicId}
        />
      ) : null}

      <div className="switcher" role="tablist" aria-label="Sections" hidden={view === "practice"}>
        {(
          [
            ["library", "Lessons"],
            ["tutor", "Tutor"],
            ["bench", "Code pad"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={panel === id} onClick={() => setPanel(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="workspace" data-panel={panel} hidden={view === "practice"}>
        <aside className="library">
          <section>
            <h2>Language</h2>
            <div className="lang-grid">
              {languages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === languageId ? "lang on" : "lang"}
                  onClick={() => setLanguageId(item.id)}
                >
                  <strong>{item.name}</strong>
                  <span>{item.family}</span>
                </button>
              ))}
            </div>
            <p className="aside-note">{language.note}</p>
          </section>

          <section>
            <div className="section-row">
              <h2>DSA</h2>
              <span>{language.name}</span>
            </div>
            <p className="aside-note">The logic track. Same structures and algorithms, written in the language you picked.</p>
            <LessonList
              items={dsaLessons}
              topicId={topicId}
              onSelect={(id) => {
                setTopicId(id);
                setBench("trace");
              }}
              onTeach={(item) => {
                setTopicId(item.id);
                setMode("learn");
                setPanel("tutor");
                ask(`Teach me ${item.title} in ${language.name}. Explain the idea, the cost, and the code, then check me.`, {
                  topicId: item.id,
                  mode: "learn",
                  language: language.id,
                });
              }}
              onQuiz={(item) => {
                setTopicId(item.id);
                setMode("drill");
                setPanel("tutor");
                ask(`Quiz me on ${item.title}. One question only.`, {
                  topicId: item.id,
                  mode: "drill",
                  language: language.id,
                });
              }}
            />
          </section>

          <section>
            <div className="section-row">
              <h2>AI courses</h2>
              <span>{language.name}</span>
            </div>
            <p className="aside-note">Libraries, artificial intelligence, machine learning, LLMs, chatbots, agentic AI, and architectures.</p>
            <LessonList
              items={aiLessons}
              topicId={topicId}
              onSelect={(id) => setTopicId(id)}
              onTeach={(item) => {
                setTopicId(item.id);
                setMode("learn");
                setPanel("tutor");
                ask(`Teach me ${item.title} in ${language.name}. Explain the idea, show the code, then check me.`, {
                  topicId: item.id,
                  mode: "learn",
                  language: language.id,
                });
              }}
              onQuiz={(item) => {
                setTopicId(item.id);
                setMode("drill");
                setPanel("tutor");
                ask(`Quiz me on ${item.title}. One question only.`, {
                  topicId: item.id,
                  mode: "drill",
                  language: language.id,
                });
              }}
            />
          </section>

          <section>
            <details className="basics">
              <summary>Language basics</summary>
              <LessonList
                items={basicLessons}
                topicId={topicId}
                onSelect={(id) => setTopicId(id)}
                onTeach={(item) => {
                  setTopicId(item.id);
                  setMode("learn");
                  setPanel("tutor");
                  ask(`Teach me ${item.title} in ${language.name}. Explain the idea, show the syntax, then check me.`, {
                    topicId: item.id,
                    mode: "learn",
                    language: language.id,
                  });
                }}
                onQuiz={(item) => {
                  setTopicId(item.id);
                  setMode("drill");
                  setPanel("tutor");
                  ask(`Quiz me on ${item.title}. One question only.`, {
                    topicId: item.id,
                    mode: "drill",
                    language: language.id,
                  });
                }}
              />
            </details>
          </section>
        </aside>

        <main className="tutor">
          <div className="controls">
            <div className="segmented" role="group" aria-label="Mode">
              {(
                [
                  ["learn", "Learn"],
                  ["fix", "Fix"],
                  ["drill", "Drill"],
                ] as const
              ).map(([id, label]) => (
                <button key={id} type="button" className={mode === id ? "on" : ""} onClick={() => setMode(id)}>
                  {label}
                </button>
              ))}
            </div>
            <label className="select">
              Level
              <select value={level} onChange={(event) => setLevel(event.target.value as Level)}>
                {levels.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="segmented" role="group" aria-label="Coaching style">
              <button type="button" className={coach === "guide" ? "on" : ""} onClick={() => setCoach("guide")}>
                Guide me
              </button>
              <button type="button" className={coach === "show" ? "on" : ""} onClick={() => setCoach("show")}>
                Show me
              </button>
            </div>
            <button type="button" className="ghost" onClick={() => setMessages([])}>
              New chat
            </button>
          </div>
          <p className="level-hint">{levels.find((item) => item.id === level)?.hint}. {coach === "guide" ? "Hints before the full answer." : "The answer first, then why."}</p>

          <div className="thread" ref={threadRef}>
            {messages.length === 0 ? (
              <div className="empty">
                <p className="eyebrow">Start anywhere</p>
                <h2>What do you want to understand?</h2>
                <p>
                  Ask for a data structure or an algorithm. Quill writes it in {language.name}. Or hand over code on the pad and ask for a correction.
                  {ai
                    ? " The live model can leave the lesson list and teach whatever you name."
                    : " The built-in desk covers DSA plus libraries, AI, machine learning, LLMs, chatbots, agents, and architectures."}
                </p>
                <div className="starters">
                  {[
                    `Teach me binary search in ${language.name}.`,
                    `How does a stack differ from a queue? Show both in ${language.name}.`,
                    `Walk breadth-first search on a small graph in ${language.name}.`,
                  ].map((prompt) => (
                    <button key={prompt} type="button" onClick={() => ask(prompt, { mode: "learn" })}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <article key={message.id} className={message.role === "user" ? "bubble mine" : "bubble"}>
                  <p className="who">{message.role === "user" ? "You" : "Quill"}</p>
                  <MessageBody text={textOf(message.parts)} />
                </article>
              ))
            )}
            {busy ? <p className="pending">Quill is writing…</p> : null}
            {error ? (
              <p className="error" role="alert">
                Quill couldn&apos;t finish that reply. Check the AI Gateway key in .env.local, then try again. The built-in desk still works if you remove the key.
              </p>
            ) : null}
          </div>

          <form className="composer" onSubmit={onSubmit}>
            <label className="sr" htmlFor="ask">
              Message Quill
            </label>
            <textarea
              id="ask"
              value={input}
              placeholder={
                mode === "fix"
                  ? "Say what the code should do, or ask Quill to correct the pad."
                  : mode === "drill"
                    ? "Answer the question, or ask for another."
                    : `Ask about ${language.name}, a concept, or the logic.`
              }
              rows={3}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  onSubmit(event);
                }
              }}
            />
            <div className="composer-bar">
              <span>{language.name} · {topic.title}</span>
              {busy ? (
                <button type="button" onClick={() => stop()}>
                  Stop
                </button>
              ) : (
                <button type="submit" disabled={!input.trim()}>
                  Send
                </button>
              )}
            </div>
          </form>
        </main>

        <aside className="bench">
          <div className="segmented bench-tabs" role="tablist">
            <button type="button" className={bench === "pad" ? "on" : ""} onClick={() => setBench("pad")}>
              Correct
            </button>
            <button type="button" className={bench === "trace" ? "on" : ""} onClick={() => setBench("trace")}>
              Trace
            </button>
          </div>

          {bench === "trace" ? (
            <LogicTrace languageId={language.id} fence={language.fence} />
          ) : (
            <div className="pad">
              <div className="section-row">
                <h2>Code to correct</h2>
                <button
                  type="button"
                  className="ghost"
                  onClick={() => {
                    setCode(buggyExamples[language.id] ?? buggyExamples.other);
                    setIntent("Return the average of the numbers.");
                  }}
                >
                  Load a bug
                </button>
              </div>
              <p className="aside-note">
                The checklist updates as you type. Add a library below, or ask Quill when you want the rewrite and the reason for each change.
              </p>
              <LibraryPicker languageId={language.id} onAdd={(snippet) => setCode((current) => insertLibrary(current, snippet))} />
              <label className="sr" htmlFor="intent">
                What the code should do
              </label>
              <input
                id="intent"
                value={intent}
                onChange={(event) => setIntent(event.target.value)}
                placeholder="What should this code do?"
              />
              <textarea
                className="codepad"
                value={code}
                spellCheck={false}
                aria-label={`${language.name} code`}
                onChange={(event) => setCode(event.target.value)}
              />
              <button
                type="button"
                className="correct"
                disabled={busy || !code.trim()}
                onClick={() => {
                  setMode("fix");
                  setPanel("tutor");
                  const goal = intent.trim() ? `It should: ${intent.trim()}` : "Make it correct and idiomatic.";
                  ask(
                    `${goal}\n\nPlease correct this ${language.name} code and explain each change.\n\n\`\`\`${language.fence}\n${code}\n\`\`\``,
                    { mode: "fix", code, language: language.id },
                  );
                }}
              >
                Ask Quill to correct this
              </button>
              <ul className="findings">
                {findings.map((finding) => (
                  <li key={`${finding.line}-${finding.title}`} data-severity={finding.severity}>
                    <span>Line {finding.line}</span>
                    <strong>{finding.title}</strong>
                    <p>{finding.detail}</p>
                  </li>
                ))}
              </ul>
              <details className="syntax-card">
                <summary>{topic.title} in {language.name}</summary>
                <pre>
                  <code>{snippetFor(language.id, topic.snippet)}</code>
                </pre>
              </details>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
