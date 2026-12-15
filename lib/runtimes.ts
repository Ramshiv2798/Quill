export type Runtime = {
  language: string;
  version: string;
  file: string;
};

/** Versions from the public Piston runtime list. JavaScript 18 is Node, not Deno. */
export const runtimes: Record<string, Runtime | null> = {
  python: { language: "python", version: "3.10.0", file: "main.py" },
  javascript: { language: "javascript", version: "18.15.0", file: "main.js" },
  typescript: { language: "typescript", version: "5.0.3", file: "main.ts" },
  java: { language: "java", version: "15.0.2", file: "Main.java" },
  c: { language: "c", version: "10.2.0", file: "main.c" },
  cpp: { language: "c++", version: "10.2.0", file: "main.cpp" },
  go: { language: "go", version: "1.16.2", file: "main.go" },
  rust: { language: "rust", version: "1.68.2", file: "main.rs" },
  kotlin: { language: "kotlin", version: "1.8.20", file: "Main.kt" },
  bash: { language: "bash", version: "5.2.0", file: "main.sh" },
  sql: { language: "sqlite3", version: "3.36.0", file: "main.sql" },
  html: null,
  other: null,
};

export const monacoLanguage: Record<string, string> = {
  python: "python",
  javascript: "javascript",
  typescript: "typescript",
  java: "java",
  c: "c",
  cpp: "cpp",
  go: "go",
  rust: "rust",
  kotlin: "kotlin",
  sql: "sql",
  html: "html",
  bash: "shell",
  other: "plaintext",
};
