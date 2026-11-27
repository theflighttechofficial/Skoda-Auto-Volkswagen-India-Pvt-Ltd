import { getSkodaAIAnswer, type AnswerMeta } from "./_lib/ai.js";
import { clientIp, isRateLimited, MAX_QUESTION_LENGTH } from "./_lib/limit.js";

// Vercel Node.js serverless function — handles the AI Advisor endpoint
// used by all three brands (Škoda, Volkswagen, Audi). Kept framework-free
// (no Express) so it runs directly under Vercel's Node runtime.
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (isRateLimited(clientIp(req))) {
    res.setHeader("Retry-After", "600");
    res.status(429).json({ error: "Too many questions. Try again in a few minutes." });
    return;
  }

  try {
    const { question, model, variant, engine, brand } = req.body || {};
    if (!question || typeof question !== "string") {
      res.status(400).json({ error: "A valid question is required." });
      return;
    }
    if (question.length > MAX_QUESTION_LENGTH) {
      res.status(400).json({ error: `Questions must be ${MAX_QUESTION_LENGTH} characters or fewer.` });
      return;
    }

    const meta: AnswerMeta = {};
    const answer = await getSkodaAIAnswer({ question, model, variant, engine, brand }, meta);
    res.status(200).json({ answer, source: meta.source, reason: meta.reason });
  } catch (err) {
    console.error("AI Advisor handler error:", err);
    res.status(500).json({ error: "Something went wrong generating a response." });
  }
}
