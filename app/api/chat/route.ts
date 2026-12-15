import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { deskReply, instructionsFor, type TutorContext } from "../../../lib/tutor";
import type { Coach, Level, Mode } from "../../../lib/curriculum";

export const maxDuration = 60;

const MODEL = process.env.TUTOR_MODEL || "anthropic/claude-sonnet-5.5";

function liveModelAvailable() {
  return Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN);
}

function textOf(message: UIMessage): string {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("\n")
    .trim();
}

function pick(value: unknown, allowed: readonly string[], fallback: string): string {
  return typeof value === "string" && allowed.includes(value) ? value : fallback;
}

function contextFrom(body: Record<string, unknown>): TutorContext {
  return {
    language: typeof body.language === "string" ? body.language.slice(0, 40) : "python",
    level: pick(body.level, ["beginner", "comfortable", "sharp"], "beginner") as Level,
    mode: pick(body.mode, ["learn", "fix", "drill"], "learn") as Mode,
    coach: pick(body.coach, ["guide", "show"], "show") as Coach,
    code: typeof body.code === "string" ? body.code.slice(0, 20000) : "",
    topicId: typeof body.topicId === "string" ? body.topicId.slice(0, 40) : "",
  };
}

function deskStream(text: string) {
  return createUIMessageStream({
    execute({ writer }) {
      writer.write({ type: "start" });
      writer.write({ type: "text-start", id: "desk" });
      writer.write({ type: "text-delta", id: "desk", delta: text });
      writer.write({ type: "text-end", id: "desk" });
      writer.setOutcome({ status: "completed" });
    },
  });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Record<string, unknown>;
  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Send a message first." }, { status: 400 });
  }

  const context = contextFrom(body);
  const uiMessages = messages as UIMessage[];
  const transcript = uiMessages.map((message) => ({
    role: message.role,
    text: textOf(message),
  }));
  const desk = () =>
    createUIMessageStreamResponse({
      stream: deskStream(deskReply(transcript, context)),
    });

  if (!liveModelAvailable()) return desk();

  try {
    const result = streamText({
      model: MODEL,
      instructions: instructionsFor(context),
      messages: await convertToModelMessages(uiMessages),
    });
    const reader = result.stream.getReader();
    const buffered: { type?: string }[] = [];
    let live = false;
    while (buffered.length < 12) {
      const next = await reader.read();
      if (next.done || next.value?.type === "error") break;
      buffered.push(next.value);
      if (next.value?.type === "text-delta" || next.value?.type === "text") {
        live = true;
        break;
      }
    }
    if (!live) return desk();

    const replay = new ReadableStream({
      async start(controller) {
        for (const part of buffered) controller.enqueue(part);
        while (true) {
          const next = await reader.read();
          if (next.done || next.value?.type === "error") {
            controller.close();
            return;
          }
          controller.enqueue(next.value);
        }
      },
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: replay }),
    });
  } catch {
    return desk();
  }
}
