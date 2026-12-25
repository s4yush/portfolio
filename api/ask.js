// Siri sends a question here when it has no ready answer.
// The key stays on the server: set GROQ_API_KEY in Vercel. Without it, Siri uses its ready answers only.
import { facts } from "../src/profile.js";

const SYSTEM = `You are Siri on the portfolio of Suyash Singh. Answer in one or two short, plain sentences, in the language of the question.
Use only these facts. If they do not answer the question, say you don't know and point to the GitHub link.

${facts}`;

export async function POST(request) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return Response.json({ error: "no key" }, { status: 503 });

  const question = (await request.json().catch(() => null))?.question;
  if (typeof question !== "string" || !question.trim() || question.length > 300)
    return Response.json({ error: "bad question" }, { status: 400 });

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        reasoning_effort: "low",
        max_completion_tokens: 400,
        temperature: 0.3,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: question.trim() },
        ],
      }),
      signal: AbortSignal.timeout(8000),
    });
    const answer = res.ok && (await res.json()).choices?.[0]?.message?.content?.trim();
    if (answer) return Response.json({ answer });
    console.error("Groq", res.status);
  } catch (error) {
    console.error("Groq", error);
  }
  return Response.json({ error: "no answer" }, { status: 502 });
}
