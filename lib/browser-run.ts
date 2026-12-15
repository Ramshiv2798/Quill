import { transform } from "sucrase";

export type BrowserRun = {
  stdout: string;
  stderr: string;
  exitCode: number;
  compiled: boolean;
};

type Pyodide = {
  setStdout: (options: { batched: (text: string) => void }) => void;
  setStderr: (options: { batched: (text: string) => void }) => void;
  globals: { set: (name: string, value: string) => void };
  runPythonAsync: (code: string) => Promise<unknown>;
};

let pythonRuntime: Promise<Pyodide> | null = null;

function loadPython(): Promise<Pyodide> {
  if (!pythonRuntime) {
    const load = new Function(
      "return import('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.mjs')",
    ) as () => Promise<{ loadPyodide: (options: { indexURL: string }) => Promise<Pyodide> }>;
    pythonRuntime = load().then((mod) =>
      mod.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" }),
    );
  }
  return pythonRuntime;
}

function runJavaScript(code: string, stdin: string): Promise<BrowserRun> {
  const source = `
    self.onmessage = (event) => {
      const { code, stdin } = event.data;
      const lines = [];
      const require = (name) => {
        if (name === "fs") return { readFileSync: () => stdin };
        throw new Error("Only fs can be required in this sandbox.");
      };
      const console = { log: (...args) => lines.push(args.map((item) => String(item)).join(" ")) };
      try {
        const program = new Function("require", "console", code);
        program(require, console);
        self.postMessage({ stdout: lines.join("\\n"), stderr: "", exitCode: 0, compiled: true });
      } catch (error) {
        self.postMessage({
          stdout: lines.join("\\n"),
          stderr: error instanceof Error ? error.message : String(error),
          exitCode: 1,
          compiled: true,
        });
      }
    };
  `;
  const worker = new Worker(URL.createObjectURL(new Blob([source], { type: "text/javascript" })));
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({ stdout: "", stderr: "Time limit exceeded (3s).", exitCode: 1, compiled: true });
    }, 3000);
    worker.onmessage = (event: MessageEvent<BrowserRun>) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = () => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ stdout: "", stderr: "The program failed to start.", exitCode: 1, compiled: true });
    };
    worker.postMessage({ code, stdin });
  });
}

async function runPython(code: string, stdin: string): Promise<BrowserRun> {
  const pyodide = await loadPython();
  const stdout: string[] = [];
  const stderr: string[] = [];
  pyodide.setStdout({ batched: (text) => stdout.push(text) });
  pyodide.setStderr({ batched: (text) => stderr.push(text) });
  pyodide.globals.set("USER_STDIN", stdin);
  try {
    await pyodide.runPythonAsync(`
import sys
from io import StringIO
sys.stdin = StringIO(USER_STDIN)
`);
    await pyodide.runPythonAsync(code);
    return { stdout: stdout.join("\n"), stderr: stderr.join("\n"), exitCode: 0, compiled: true };
  } catch (error) {
    return {
      stdout: stdout.join("\n"),
      stderr: error instanceof Error ? error.message : String(error),
      exitCode: 1,
      compiled: true,
    };
  }
}

export async function runInBrowser(languageId: string, code: string, stdin: string): Promise<BrowserRun> {
  if (languageId === "javascript") return runJavaScript(code, stdin);
  if (languageId === "typescript") {
    let compiled = code;
    try {
      compiled = transform(code, { transforms: ["typescript", "imports"] }).code;
    } catch (error) {
      return {
        stdout: "",
        stderr: error instanceof Error ? error.message : "TypeScript did not compile.",
        exitCode: 1,
        compiled: false,
      };
    }
    return runJavaScript(compiled, stdin);
  }
  if (languageId === "python") return runPython(code, stdin);
  return {
    stdout: "",
    stderr: "This browser sandbox runs Python, JavaScript, and TypeScript. You can still write and reset the other languages here.",
    exitCode: 1,
    compiled: false,
  };
}

export function browserCanRun(languageId: string): boolean {
  return languageId === "python" || languageId === "javascript" || languageId === "typescript" || languageId === "html";
}
