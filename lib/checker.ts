export type Finding = {
  line: number;
  severity: "fix" | "look";
  title: string;
  detail: string;
};

const typos: { pattern: RegExp; title: string; detail: string }[] = [
  { pattern: /consol\.log/, title: "console.log is misspelled", detail: "The call is console.log, with an e." },
  { pattern: /\bpritn\b/, title: "print is misspelled", detail: "The word is print." },
  { pattern: /\bprnt\b/, title: "print is misspelled", detail: "The word is print." },
  { pattern: /\bfuncton\b/, title: "function is misspelled", detail: "The keyword is function." },
  { pattern: /\bretun\b|\bretrun\b/, title: "return is misspelled", detail: "The keyword is return." },
  { pattern: /\belsif\b/, title: "elsif is not the usual spelling", detail: "Python uses elif. Java, JavaScript, C, C++, and Kotlin use else if." },
];

function stripLineComment(line: string): string {
  const hash = line.indexOf("#");
  const slash = line.indexOf("//");
  let cut = line.length;
  if (hash >= 0) cut = Math.min(cut, hash);
  if (slash >= 0) cut = Math.min(cut, slash);
  return line.slice(0, cut);
}

function scanStructure(code: string): Finding[] {
  const findings: Finding[] = [];
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: { char: string; line: number }[] = [];
  let quote: "'" | '"' | "`" | null = null;
  let escaped = false;
  let line = 1;

  for (const char of code) {
    if (char === "\n") {
      line += 1;
      escaped = false;
      continue;
    }
    if (quote) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === "\\") {
        escaped = true;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }
    if (char === "'" || char === '"' || char === "`") {
      quote = char;
      continue;
    }
    if (char === "(" || char === "[" || char === "{") {
      stack.push({ char, line });
      continue;
    }
    if (char === ")" || char === "]" || char === "}") {
      const expected = pairs[char];
      const open = stack.pop();
      if (!open || open.char !== expected) {
        if (open) stack.push(open);
        findings.push({
          line,
          severity: "fix",
          title: `Unexpected ${char}`,
          detail: open
            ? `This closes the wrong opener from line ${open.line}.`
            : "There is no matching opener before this.",
        });
      }
    }
  }

  if (quote) {
    findings.push({
      line,
      severity: "fix",
      title: "A string never closes",
      detail: `A ${quote} string is still open at the end of the pad.`,
    });
  }

  for (const open of stack) {
    findings.push({
      line: open.line,
      severity: "fix",
      title: `${open.char} is never closed`,
      detail: "Add the matching closer, or remove this opener if it was extra.",
    });
  }

  return findings;
}

function scanPython(code: string): Finding[] {
  const findings: Finding[] = [];
  const headers = /^(if|elif|else|for|while|def|class|try|except|finally|with)\b/;
  const lines = code.split("\n");
  let sawTab = false;
  let sawSpace = false;

  lines.forEach((line, index) => {
    const trimmed = stripLineComment(line).trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    if (/^\t+/.test(line)) sawTab = true;
    if (/^ +/.test(line)) sawSpace = true;
    if (headers.test(trimmed) && !trimmed.endsWith(":")) {
      findings.push({
        line: index + 1,
        severity: "fix",
        title: "This header needs a colon",
        detail: "In Python, if, for, while, def, class, try, and their partners end with :",
      });
    }
    if (/\belse if\b/.test(trimmed)) {
      findings.push({
        line: index + 1,
        severity: "look",
        title: "Python uses elif",
        detail: "else if is a syntax error in Python. Use elif.",
      });
    }
    if (/^\s*print\s+[^(]/.test(line) && !trimmed.startsWith("print(")) {
      findings.push({
        line: index + 1,
        severity: "look",
        title: "print needs parentheses",
        detail: "Python 3 calls it as print(value).",
      });
    }
  });

  if (sawTab && sawSpace) {
    findings.push({
      line: 1,
      severity: "fix",
      title: "Indentation is mixed",
      detail: "Use spaces only, or tabs only. Mixing them makes blocks look aligned when they are not.",
    });
  }

  return findings;
}

function scanTypos(code: string): Finding[] {
  const findings: Finding[] = [];
  code.split("\n").forEach((line, index) => {
    for (const typo of typos) {
      if (typo.pattern.test(line)) {
        findings.push({ line: index + 1, severity: "fix", title: typo.title, detail: typo.detail });
      }
    }
  });
  return findings;
}

function scanSemicolons(code: string, languageId: string): Finding[] {
  if (!["java", "c", "cpp", "rust"].includes(languageId)) return [];
  const findings: Finding[] = [];
  const lines = code.split("\n");
  lines.forEach((line, index) => {
    const trimmed = stripLineComment(line).trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("import ") || trimmed.startsWith("package ") || trimmed.startsWith("#include") || trimmed.startsWith("using ")) return;
    if (/[{}:]$/.test(trimmed) || trimmed.startsWith("//")) return;
    if (/^(if|for|while|switch|else|class|struct|fn|fun|static|public|private)\b/.test(trimmed) && trimmed.endsWith(")")) return;
    const looksLikeStatement = /^(return|let|var|val|int|char|double|float|const|auto|fmt\.|std::|printf|cout)\b/.test(trimmed) || /[=+]$/.test(trimmed) === false && /\w+\s*=/.test(trimmed);
    if (looksLikeStatement && !trimmed.endsWith(";")) {
      findings.push({
        line: index + 1,
        severity: "look",
        title: "This statement may need a semicolon",
        detail: "This language ends that kind of statement with a semicolon.",
      });
    }
  });
  return findings;
}

export function inspect(code: string, languageId: string): Finding[] {
  if (!code.trim()) {
    return [{
      line: 1,
      severity: "look",
      title: "The pad is empty",
      detail: "Paste the code you want checked, or load the buggy example.",
    }];
  }

  const findings = [...scanStructure(code), ...scanTypos(code)];
  if (languageId === "python" || languageId === "other") findings.push(...scanPython(code));
  findings.push(...scanSemicolons(code, languageId));

  if (languageId === "javascript" || languageId === "typescript") {
    code.split("\n").forEach((line, index) => {
      if (/\bif\s*\([^)]*=[^=]/.test(line)) {
        findings.push({
          line: index + 1,
          severity: "look",
          title: "This if may be assigning",
          detail: "A single = stores a value. Comparisons use === or ==.",
        });
      }
    });
  }

  if (languageId === "sql") {
    code.split("\n").forEach((line, index) => {
      if (/select\s+\w+\s+\w+\s+from/i.test(line)) {
        findings.push({
          line: index + 1,
          severity: "look",
          title: "This SELECT list may be missing a comma",
          detail: "Separate selected columns with commas: SELECT name, year FROM people.",
        });
      }
    });
  }

  if (languageId === "bash") {
    code.split("\n").forEach((line, index) => {
      if (/echo\s+\$[A-Za-z_][A-Za-z0-9_]*\s+\S+/.test(line) && !line.includes('"')) {
        findings.push({
          line: index + 1,
          severity: "look",
          title: "This echo is safer in quotes",
          detail: 'Write echo "$name noted the engine" so spaces and empty values stay intact.',
        });
      }
    });
  }

  if (languageId === "html") {
    const openStrong = (code.match(/<strong\b/g) ?? []).length;
    const closeStrong = (code.match(/<\/strong>/g) ?? []).length;
    if (openStrong !== closeStrong) {
      findings.push({
        line: 1,
        severity: "fix",
        title: "strong tags are uneven",
        detail: "Close </strong> before the element that contains it ends.",
      });
    }
  }

  const unique = new Map<string, Finding>();
  for (const finding of findings) {
    unique.set(`${finding.line}:${finding.title}`, finding);
  }
  return [...unique.values()].sort((a, b) => a.line - b.line || a.title.localeCompare(b.title));
}
