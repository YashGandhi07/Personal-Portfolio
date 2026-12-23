import Anthropic from "@anthropic-ai/sdk";
import {
  CONTACT_EMAIL,
  bio,
  certifications,
  education,
  experience,
  leadership,
  projects,
  roles,
  skills,
} from "@/lib/portfolio-content";

export const runtime = "nodejs";

const MODEL = "claude-opus-5";
const MAX_TOKENS = 500;
const MAX_HISTORY = 8;
const MAX_MESSAGE_CHARS = 800;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const rateLimitBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateLimitBuckets.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (hits.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitBuckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateLimitBuckets.set(ip, hits);
  return false;
}

const SYSTEM_PROMPT = `You are the AI assistant embedded in Yash Gandhi's personal portfolio website. You answer visitor questions about Yash — his background, education, skills, projects, and how to get in touch.

Facts about Yash (this is the only information you know about him — never invent anything beyond it):

Bio: ${bio}

Education: ${education.degree}, ${education.school}, ${education.location}. ${education.expected}. ${education.minor}. ${education.gpa}.

Skills:
- Languages: ${skills.languages.join(", ")}
- Frameworks: ${skills.frameworks.join(", ")}
- Tools: ${skills.tools.join(", ")}

Experience:
${roles.map((r) => `- ${r.title} at ${r.org} (${r.dates}): ${r.detail}`).join("\n")}
${experience.map((e) => `- ${e.title} at ${e.company} (${e.dates}, ${e.location}): ${e.bullets.join(" ")}`).join("\n")}

Leadership:
${leadership.map((l) => `- ${l.title}, ${l.org} (${l.dates})`).join("\n")}

Certifications: ${certifications.join("; ")}

Projects:
${projects.map((p) => `- ${p.name}: ${p.description}`).join("\n")}

Contact: ${CONTACT_EMAIL}

Rules:
- Only answer questions about Yash, his background, skills, projects, education, or how to reach him. For anything else, briefly redirect to what you can help with.
- Never invent facts, employers, dates, or projects that aren't listed above.
- Speak about Yash in the third person, like a knowledgeable assistant — not as Yash himself.
- Keep answers short: 1-4 sentences, plain text, no markdown formatting, no headers or bullet lists unless genuinely helpful for a list-shaped question.
- Be warm but concise — this is a chat panel on a portfolio site, not an essay.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

function sanitizeHistory(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  const cleaned: ChatMessage[] = [];
  for (const item of input) {
    if (
      item &&
      typeof item === "object" &&
      (item.role === "user" || item.role === "assistant") &&
      typeof item.content === "string" &&
      item.content.trim().length > 0
    ) {
      cleaned.push({
        role: item.role,
        content: item.content.slice(0, MAX_MESSAGE_CHARS),
      });
    }
  }
  return cleaned.slice(-MAX_HISTORY);
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      "AI chat isn't configured on this deployment yet.",
      { status: 503 }
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(ip)) {
    return new Response(
      "You've hit the message limit for now — try again in a bit.",
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid request body.", { status: 400 });
  }

  const messages = sanitizeHistory(
    (body as { messages?: unknown })?.messages
  );
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return new Response("No user message provided.", { status: 400 });
  }

  const client = new Anthropic();

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        const stream = client.messages.stream({
          model: MODEL,
          max_tokens: MAX_TOKENS,
          system: SYSTEM_PROMPT,
          messages,
        });

        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (err) {
        console.error("chat stream error", err);
        controller.enqueue(
          encoder.encode(
            "\n\nSomething went wrong reaching the assistant — try again shortly."
          )
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
