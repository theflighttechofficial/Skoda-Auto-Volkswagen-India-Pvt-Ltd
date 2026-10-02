import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { getSkodaAIAnswer } from "./api/_lib/ai";
import { clientIp, isRateLimited, MAX_QUESTION_LENGTH } from "./api/_lib/limit";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
    next();
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Handler for the Škoda / Volkswagen / Audi AI Advisor
  const handleSkodaAIQuery = async (req: express.Request, res: express.Response) => {
    if (isRateLimited(clientIp(req))) {
      res.setHeader("Retry-After", "600");
      res.status(429).json({ error: "Too many questions. Try again in a few minutes." });
      return;
    }
    const { question, model, variant, engine, brand } = req.body || {};
    if (!question || typeof question !== "string") {
      res.status(400).json({ error: "A valid question is required." });
      return;
    }
    if (question.length > MAX_QUESTION_LENGTH) {
      res.status(400).json({ error: `Questions must be ${MAX_QUESTION_LENGTH} characters or fewer.` });
      return;
    }
    try {
      const answer = await getSkodaAIAnswer({ question, model, variant, engine, brand });
      res.json({ answer });
    } catch (err) {
      console.error("AI Advisor handler error:", err);
      res.status(500).json({ error: "Something went wrong generating a response." });
    }
  };

  // Provide both routes for full backwards compatibility
  app.post("/api/ask-skoda-ai", handleSkodaAIQuery);
  app.post("/api/ask-slavia-ai", handleSkodaAIQuery);
  app.post("/api/ask-vw-ai", handleSkodaAIQuery);
  app.post("/api/ask-brand-ai", handleSkodaAIQuery);

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0" },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use("/assets", express.static(path.join(distPath, "assets"), { immutable: true, maxAge: "1y" }));
    app.use(express.static(distPath, { maxAge: "1h" }));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
