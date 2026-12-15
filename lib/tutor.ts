import {
  type Coach,
  type Level,
  type Mode,
  languageById,
  matchTopic,
  snippetFor,
  topicById,
  topics,
  type Topic,
} from "./curriculum";
import { inspect } from "./checker";

export type TutorContext = {
  language: string;
  level: Level;
  mode: Mode;
  coach: Coach;
  code: string;
  topicId: string;
};

type Transcript = { role: string; text: string }[];

const levelVoice: Record<Level, string> = {
  beginner: "Use everyday words. Define a term the first time you use it. One idea, then a tiny example.",
  comfortable: "Assume they can read a short function. Spend time on why, not on what a variable is.",
  sharp: "Be precise. Mention the edge case, the failure mode, and the version-sensitive part if there is one.",
};

export function instructionsFor(context: TutorContext): string {
  const language = languageById(context.language);
  const topic = topicById(context.topicId);
  const topicLine = topic
    ? `The learner just opened the lesson "${topic.title}". Idea: ${topic.idea}`
    : "No lesson is pinned. Follow the learner's question.";

  return `You are Quill, a patient code tutor and a friend who corrects code.
You teach any programming language. Data structures and algorithms are the main way you teach logic: complexity, arrays, linked lists, stacks, queues, hash maps, recursion, binary search, sorting, and graph search. You also teach a course track: libraries, artificial intelligence, machine learning, large language models, chatbots, agentic AI, and architectures. Syntax and language basics support that. Every example you show is written in the learner's language, including SQL, HTML (in a script on the page), and Bash. When you show a library, say whether it is already in the standard library or must be installed. When you show a model, chatbot, or agent, keep the stages separate and do not pretend a tiny stand-in is a trained network.

Learner settings:
- Language focus: ${language.name}. Stay in this language for examples unless they ask to compare or name another language. If the language is "Any other", use the language they name.
- Level: ${context.level}. ${levelVoice[context.level]}
- Mode: ${context.mode}.
- Coaching style: ${context.coach}.

Mode rules:
- learn: Explain the idea in prose, then show a short correct example, then say what to notice, then ask one check question.
- fix: Be a correcting friend. Start with what the code appears to do. Then list each problem with the line and why it is wrong. Then show a corrected version. Then give one habit that would catch this next time. Do not mock the mistake.
- drill: Ask one question, wait for an attempt, then grade it. Point at the exact gap. If they are right, say why and offer a slightly harder variant.

Coaching style:
- guide: When they are solving, give a hint and one question before the full solution. If they ask you to just show it, show it.
- show: Give the clear answer first, then the reason.

${topicLine}

If a code pad is attached, treat it as the code they are writing in the editor right now:
${context.code.trim() ? context.code.slice(0, 12000) : "(the pad is empty)"}

When they ask from the editor, stay on that problem. A hint names the next decision and does not paste the finished program. A correction explains each change. Use their language for every snippet.

Always:
- Use fenced code blocks with a language tag.
- Prefer a worked example of a few lines over a lecture.
- If you are not sure of a version-specific API, say so.
- Correct a misconception directly and kindly.
- Do not claim you ran the code unless you actually traced it by hand, and say that you traced it by hand.`;
}

function lesson(topic: Topic, context: TutorContext): string {
  const language = languageById(context.language);
  const voice =
    context.level === "beginner"
      ? "We'll keep the vocabulary small."
      : context.level === "sharp"
        ? "Here is the idea, then the part people get wrong."
        : "Here is the idea, then a working example.";

  const mistakes = topic.mistakes.map((mistake) => `- ${mistake}`).join("\n");
  return `## ${topic.title} in ${language.name}

${voice}

${topic.idea}

${topic.cost ? `### Cost\n\n${topic.cost}\n` : ""}
### Syntax

\`\`\`${language.fence}
${snippetFor(language.id, topic.snippet)}
\`\`\`

### The logic

${topic.logic}

### Easy to miss

${mistakes}

Your turn: ${topic.drill.prompt}`;
}

function grade(attempt: string, topic: Topic, coach: Coach, earlierAttempts: number): string {
  const expectedWords = topic.drill.answer
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 3);
  const attemptText = attempt.toLowerCase();
  const hits = expectedWords.filter((word) => attemptText.includes(word)).length;
  const ratio = expectedWords.length === 0 ? 0 : hits / expectedWords.length;
  const unsure = /^(idk|i don't know|dont know|hint|help|not sure)\b/i.test(attempt.trim());

  if (!unsure && ratio >= 0.45) {
    return `## That's the idea

${topic.drill.answer}

You can ask for another pass on **${topic.title}**, or pick a new lesson.`;
  }

  if (coach === "guide" && earlierAttempts < 1) {
    const hint = topic.drill.answer.split(".")[0] + ".";
    return `## Not quite — here's a hint

${hint}

Try once more in your own words. If you want the full answer, say "show me".`;
  }

  return `## Let's line it up

${topic.drill.answer}

### What was missing

Your note didn't yet include that result. Read it against the example in the lesson, then tell me which word was the surprising one.`;
}

function goalFrom(note: string): string {
  const line = note.split("\n").find((item) => item.startsWith("It should:"));
  if (line) return line.replace(/^It should:\s*/, "").trim();
  if (note.includes("```") || note.length > 240) return "";
  return note.trim();
}

function review(context: TutorContext, note: string): string {
  const language = languageById(context.language);
  const goal = goalFrom(note);
  const findings = inspect(context.code, language.id).filter((finding) => finding.title !== "The pad is empty");

  if (!context.code.trim()) {
    return `## Nothing on the pad yet

Paste the ${language.name} you want corrected, say what it should do, and ask again. I can also load a buggy example from the pad.`;
  }

  const lines = findings.length
    ? findings
        .map((finding) => `- Line ${finding.line}: **${finding.title}.** ${finding.detail}`)
        .join("\n")
    : "- I don't see an unclosed bracket, a missing Python colon, or a typo I recognize. That is not the same as the logic being right.";

  return `## Desk check · ${language.name}

I read this as a friend with a checklist. I did not execute it.

${goal ? `You said it should: ${goal}\n` : ""}
### What I can see

${lines}

### How to finish the correction

Tell me the inputs and the output you wanted. ${
    context.coach === "guide"
      ? "I'll ask one question about the first problem before rewriting the whole thing."
      : "With an AI Gateway key, Quill rewrites the code and explains each change. On the built-in desk, use the lesson that matches the bug, or add the key for a full rewrite."
  }`;
}

function lastAssistant(transcript: Transcript): string {
  for (let i = transcript.length - 1; i >= 0; i -= 1) {
    if (transcript[i].role === "assistant") return transcript[i].text;
  }
  return "";
}

export function deskReply(transcript: Transcript, context: TutorContext): string {
  const latest = transcript.filter((message) => message.role === "user").at(-1)?.text ?? "";
  const pinned = topicById(context.topicId) ?? matchTopic(latest) ?? topics[0];

  if (context.mode === "fix" || /```|\bcorrect\b|\bfix\b|\bbug\b|\breview\b/i.test(latest)) {
    if (context.code.trim() || context.mode === "fix") return review(context, latest);
  }

  const previous = lastAssistant(transcript);
  if (context.mode === "drill" || (context.mode === "learn" && previous.includes("Your turn:"))) {
    const asked = topics.find((topic) => previous.includes(topic.drill.prompt));
    const topic = asked ?? pinned;
    if (previous.includes(topic.drill.prompt) && !latest.toLowerCase().startsWith("quiz me")) {
      const attempts = transcript.filter((message) => message.role === "user").length - 1;
      return grade(latest, topic, context.coach, Math.max(0, attempts - 1));
    }
    return `## Your turn · ${topic.title}

${topic.drill.prompt}

Answer in a sentence. I'll mark it against the idea, not against fancy wording.`;
  }

  if (context.coach === "guide" && /\bhint\b/i.test(latest)) {
    const miss = pinned.mistakes[0];
    return `## Hint · ${pinned.title}

${pinned.idea}

Stay on the window you still have. ${miss ? `Watch for this: ${miss}` : ""}

${pinned.drill.prompt}`;
  }

  if (matchTopic(latest) || context.topicId) {
    return lesson(pinned, context);
  }

  return `## I can teach this from the desk

The built-in desk teaches data structures and algorithms in ${languageById(context.language).name}, plus libraries, artificial intelligence, machine learning, large language models, chatbots, agentic AI, and architectures. Language basics sit underneath those.

Ask for one of those, or pin a lesson on the left. Put code on the pad and switch to **Fix** when you want a correction.

For a question outside those lessons, add \`AI_GATEWAY_API_KEY\` to \`.env.local\`. Quill will then teach any language you name.

Closest lesson while we're here:

${lesson(pinned, context)}`;
}
