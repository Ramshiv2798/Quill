"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { languages, snippetFor, topics } from "../lib/curriculum";
import { insertLibrary } from "../lib/courses";
import { challengeFor, starterFor, type Sample } from "../lib/problems";
import { browserCanRun, runInBrowser } from "../lib/browser-run";
import type { Coach, Level } from "../lib/curriculum";
import { monacoLanguage } from "../lib/runtimes";
import { EditorBot } from "./editor-bot";
import { LibraryPicker } from "./library-picker";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

type RunResult = { stdout: string; stderr: string; exitCode: number; compiled: boolean };
type CaseResult = { sample: Sample; ok: boolean; stdout: string; stderr: string };

function seed(languageId: string, topicId: string): string {
  return starterFor(languageId, topicId) ?? snippetFor(languageId, topicId);
}

function sameOutput(actual: string, expected: string): boolean {
  const clean = (value: string) => value.replace(/\r\n/g, "\n").trim();
  return clean(actual) === clean(expected);
}

async function execute(languageId: string, code: string, stdin: string): Promise<RunResult> {
  return runInBrowser(languageId, code, stdin);
}

export function Practice({
  languageId,
  topicId,
  level,
  coach,
  onLanguage,
  onTopic,
}: {
  languageId: string;
  topicId: string;
  level: Level;
  coach: Coach;
  onLanguage: (id: string) => void;
  onTopic: (id: string) => void;
}) {
  const challenge = challengeFor(topicId);
  const language = languages.find((item) => item.id === languageId) ?? languages[0];
  const topic = topics.find((item) => item.id === topicId);
  const initial = useMemo(() => seed(languageId, topicId), [languageId, topicId]);
  const [code, setCode] = useState(initial);
  const [stdin, setStdin] = useState(challenge?.samples[0]?.input ?? "");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [cases, setCases] = useState<CaseResult[] | null>(null);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState("");
  const [botOpen, setBotOpen] = useState(true);
  const canRun = browserCanRun(languageId);
  const consoleText = [message, result?.stdout, result?.stderr].filter(Boolean).join("\n");

  useEffect(() => {
    setCode(initial);
    setStdin(challenge?.samples[0]?.input ?? "");
    setResult(null);
    setCases(null);
    setMessage("");
    setPreview("");
  }, [initial, challenge]);

  async function run(input: string) {
    if (languageId === "html") {
      setPreview(code);
      setResult({ stdout: "Preview updated.", stderr: "", exitCode: 0, compiled: true });
      setCases(null);
      return;
    }
    setRunning(true);
    setMessage(languageId === "python" ? "Loading Python, then running…" : "");
    try {
      const next = await execute(languageId, code, input);
      setResult(next);
    } catch (error) {
      setResult(null);
      setMessage(error instanceof Error ? error.message : "Run failed.");
    } finally {
      setRunning(false);
    }
  }

  async function runTests() {
    if (!challenge) return;
    setRunning(true);
    setMessage("");
    const next: CaseResult[] = [];
    try {
      for (const sample of challenge.samples) {
        const output = await execute(languageId, code, sample.input);
        next.push({
          sample,
          ok: output.compiled && output.exitCode === 0 && sameOutput(output.stdout, sample.output),
          stdout: output.stdout,
          stderr: output.stderr,
        });
      }
      setCases(next);
      setResult(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Tests failed to run.");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="practice" data-bot={botOpen ? "open" : "closed"}>
      <aside className="problem">
        <p className="eyebrow">Practice</p>
        <h2>{challenge?.title ?? topic?.title ?? "Editor"}</h2>
        <p>{challenge?.statement ?? topic?.idea ?? "Write code, then run it."}</p>
        {challenge ? (
          <>
            <h3>Input</h3>
            <p>{challenge.inputFormat}</p>
            <h3>Output</h3>
            <p>{challenge.outputFormat}</p>
            {challenge.samples.map((sample, index) => (
              <div key={sample.input} className="sample">
                <div className="section-row">
                  <h3>Sample {index + 1}</h3>
                  <button type="button" className="ghost" onClick={() => setStdin(sample.input)}>
                    Use as input
                  </button>
                </div>
                <pre>{sample.input}</pre>
                <p className="aside-note">Expected</p>
                <pre>{sample.output}</pre>
              </div>
            ))}
          </>
        ) : (
          <p className="aside-note">
            This lesson has no judged cases. Run it to see stdout, or open Binary Search or Insertion Sort for sample tests.
          </p>
        )}
        <h3>DSA</h3>
        <ul className="topics">
          {topics
            .filter((item) => item.track === "dsa")
            .map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={item.id === topicId ? "topic on" : "topic"}
                  onClick={() => onTopic(item.id)}
                >
                  <strong>{item.title}</strong>
                  <span>{challengeFor(item.id) ? "Judged samples" : "Run the lesson"}</span>
                </button>
              </li>
            ))}
        </ul>
        <h3>AI courses</h3>
        <ul className="topics">
          {topics
            .filter((item) => item.track === "ai")
            .map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={item.id === topicId ? "topic on" : "topic"}
                  onClick={() => onTopic(item.id)}
                >
                  <strong>{item.title}</strong>
                  <span>Run the lesson</span>
                </button>
              </li>
            ))}
        </ul>
      </aside>

      <section className="ide">
        <div className="ide-bar">
          <label className="select">
            Language
            <select value={languageId} onChange={(event) => onLanguage(event.target.value)}>
              {languages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="ghost" onClick={() => setCode(seed(languageId, topicId))} disabled={running}>
            Reset code
          </button>
          <LibraryPicker languageId={languageId} onAdd={(snippet) => setCode((current) => insertLibrary(current, snippet))} />
          <button type="button" className={botOpen ? "ghost on" : "ghost"} onClick={() => setBotOpen((open) => !open)}>
            {botOpen ? "Hide bot" : "AI bot"}
          </button>
          <button type="button" className="correct" onClick={() => run(stdin)} disabled={running || !canRun || !code.trim()}>
            {running ? "Running…" : "Run"}
          </button>
          {challenge && (languageId === "python" || languageId === "javascript" || languageId === "typescript") ? (
            <button type="button" className="correct test" onClick={runTests} disabled={running || !code.trim()}>
              Run tests
            </button>
          ) : null}
        </div>
        <div className="editor-frame">
          <Editor
            height="100%"
            theme="vs-dark"
            language={monacoLanguage[languageId] ?? "plaintext"}
            value={code}
            onChange={(value) => setCode(value ?? "")}
            options={{
              fontSize: 14,
              fontFamily: "IBM Plex Mono, ui-monospace, monospace",
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 4,
              padding: { top: 12 },
            }}
          />
        </div>
        <div className="console">
          <div className="console-grid">
            <label>
              Custom input
              <textarea value={stdin} spellCheck={false} onChange={(event) => setStdin(event.target.value)} />
            </label>
            <div>
              <span>Output</span>
              <pre className={result && result.exitCode !== 0 ? "fail" : ""}>
                {message
                  ? message
                  : result
                    ? [result.stdout, result.stderr].filter(Boolean).join("\n") || "(no output)"
                    : "Run the program to see stdout and stderr."}
              </pre>
            </div>
          </div>
          {cases ? (
            <ul className="verdicts">
              {cases.map((item, index) => (
                <li key={item.sample.input} data-ok={item.ok}>
                  <strong>{item.ok ? "Passed" : "Failed"} sample {index + 1}</strong>
                  {item.ok ? null : (
                    <p>
                      Expected {item.sample.output.trim() || "(empty)"}. Got {item.stdout.trim() || item.stderr.trim() || "(empty)"}.
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {languageId === "html" && preview ? (
            <iframe className="preview" title="HTML preview" sandbox="allow-scripts" srcDoc={preview} />
          ) : null}
          {!canRun ? (
            <p className="aside-note">
              Run works here for Python, JavaScript, and TypeScript. The other languages stay in the editor so you can write them and ask Quill to check them.
            </p>
          ) : null}
        </div>
      </section>
      {botOpen ? (
        <EditorBot
          languageId={language.id}
          languageName={language.name}
          topicId={topicId}
          topicTitle={challenge?.title ?? topic?.title ?? "this problem"}
          level={level}
          coach={coach}
          code={code}
          output={consoleText}
        />
      ) : null}
    </div>
  );
}
