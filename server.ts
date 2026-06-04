import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of GoogleGenAI as suggested by rules
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

function getGeminiClient(): GoogleGenAI | null {
  if (!ai && apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Gemini SDK successfully initialized with server key.");
    } catch (err) {
      console.error("Error initializing GoogleGenAI:", err);
    }
  }
  return ai;
}

// Ensure server endpoints are declared FIRST
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "",
  });
});

// Endpoint 1: Analyze Goal targeting (Mockup 4 style)
app.post("/api/coach/analyze-goal", async (req, res) => {
  const { objective, timeline, priority, pillar } = req.body;

  if (!objective) {
    return res.status(400).json({ error: "Goal objective is required" });
  }

  const client = getGeminiClient();

  if (!client) {
    // Elegant fallback simulation if API key is not active
    const lowerObj = objective.toLowerCase();
    let difficulty: "Low" | "Moderate" | "High" = "Moderate";
    let successChance = 78;
    let recTimeline = "6 Months";
    let message = "Breaking this goal into 3 sub-milestones will increase your success probability by 14%.";

    if (lowerObj.includes("easy") || lowerObj.includes("simple") || lowerObj.includes("water") || lowerObj.includes("read")) {
      difficulty = "Low";
      successChance = 92;
      recTimeline = "1 Month";
      message = "Excellent low-effort foundation! Perfect for developing consistency and a daily micro-habit routine.";
    } else if (lowerObj.includes("hard") || lowerObj.includes("expert") || lowerObj.includes("create startup") || lowerObj.includes("earn $1")) {
      difficulty = "High";
      successChance = 55;
      recTimeline = "12 Months";
      message = "High complexity detected. Recommend establishing structural guardrails and scheduling mandatory wellness recovery buffers to block burnout risk.";
    } else if (pillar === "Health") {
      difficulty = "Moderate";
      successChance = 80;
      recTimeline = "3 Months";
      message = "Consistent rest buffers and heart-rate monitoring are highly recommended to balance current career-related cognitive loads.";
    }

    return res.json({
      difficulty,
      successChance,
      recTimeline,
      insight: `[Simulation Mode] ${message}`,
      isSimulated: true,
    });
  }

  try {
    const prompt = `Analyze this personal development goal:
Objective: "${objective}"
Target Deadline: "${timeline || "Not Specified"}"
Priority: "${priority || "Med"}"
Life Pillar Domain: "${pillar || "General"}"

Evaluate its feasibility and provide a JSON response summarizing:
1. difficulty: either "Low", "Moderate", or "High"
2. successChance: a percentage integer from 10 to 99 representing the likelihood of completion under current cognitive loads
3. recTimeline: a recommended timeline format (e.g. "4 Months", "1 Year")
4. insight: a short, actionable 1 or 2 sentence personal operating system "AI Insight" on how to boost successful execution by structuring milestones or addressing risks (keep under 180 characters, direct and crisp).`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            difficulty: { type: Type.STRING, description: "Either 'Low', 'Moderate', or 'High'" },
            successChance: { type: Type.INTEGER, description: "Percentage integer 10 to 99" },
            recTimeline: { type: Type.STRING, description: "E.g. '6 Months' or '2 Weeks'" },
            insight: { type: Type.STRING, description: "Crisp personalized actionable coaching insight" },
          },
          required: ["difficulty", "successChance", "recTimeline", "insight"],
        },
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    return res.json({ ...data, isSimulated: false });
  } catch (error: any) {
    console.error("Gemini API error during Goal Analysis:", error);
    res.status(500).json({
      error: "AI Generation failed",
      message: error.message || "Unknown error",
    });
  }
});

// Endpoint 2: Custom Intelligent AI Coach Chat / Insights Briefing
app.post("/api/coach/chat", async (req, res) => {
  const { messages, currentScore, focusArea } = req.body;

  const client = getGeminiClient();

  if (!client) {
    // Beautiful interactive chat simulation
    const lastUserMessage = messages && messages.length > 0 ? messages[messages.length - 1].text : "";
    let reply = "Good morning, Alex. Based on your current stats, your Job Readiness increased to 68%! I recommend starting your React milestone to secure peak trajectory.";
    if (lastUserMessage.toLowerCase().includes("burnout") || lastUserMessage.toLowerCase().includes("stress") || lastUserMessage.toLowerCase().includes("tired")) {
      reply = "I notice your Burnout Risk is currently at 82%. To protect your long-term success metrics, I highly recommend scheduling a mandatory rest day this Saturday and capping learning study sessions to 1.5 hours.";
    } else if (lastUserMessage.toLowerCase().includes("money") || lastUserMessage.toLowerCase().includes("finance") || lastUserMessage.toLowerCase().includes("expense")) {
      reply = "Syncing wealth and wellness: Reduce dining out by 15% to boost your monthly savings rate to 46% and improve your overall systemic scores.";
    } else if (lastUserMessage) {
      reply = `As your LifeOS coach, I've analyzed your objective "${lastUserMessage}". Step-by-step progress on your milestones will expand your overall resilience. How else can I help optimize your goals today?`;
    }

    return res.json({
      reply: `[Simulation Mode] ${reply}`,
      isSimulated: true,
    });
  }

  try {
    const formattedHistory = (messages || []).map((m: any) => {
      return `${m.sender === "user" ? "User" : "Coach"}: ${m.text}`;
    }).join("\n");

    const prompt = `You are "LifeOS AI Assistant", an advanced, systematic personal operational system coach.
User info: name is Alex, overall score is ${currentScore || 78}/100, primary focus area is currently "${focusArea || "Career & Learnings"}".
The user is interacting with their Command Center. Provide a practical, highly-intelligent and direct coaching answer that matches the LifeOS style: systematic, reassuring, structured, avoiding fluff.

Conversation History:
${formattedHistory}

Always respond directly with the coach's answer in friendly markdown (keep under 3-4 crisp sentences).`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    return res.json({
      reply: response.text || "I was unable to formulate a response. Please review your trajectory metrics.",
      isSimulated: false,
    });
  } catch (error: any) {
    console.error("Gemini API error during Chat:", error);
    res.status(500).json({
      error: "AI Generation failed",
      message: error.message || "Unknown error",
    });
  }
});

// Endpoint 3: Daily Briefing Generator (Mockup 3 "Daily Briefing" action)
app.get("/api/coach/briefing", async (req, res) => {
  const client = getGeminiClient();

  if (!client) {
    return res.json({
      briefing: `### [Simulation MODE] LifeOS Morning Intelligence Briefing

*   **Career Trajectory**: Your Job Readiness remains steady at **92%** for Senior Frontend positions. Direct focus on TypeScript design patterns is your highest ROI path today.
*   **Burnout Alert**: Cumulative screen time and mock interview prep cycles have elevated your Burnout Risk to **82%**. Please schedule an active recovery day or mandatory screen-down rest.
*   **Wealth Correlation**: Lowering dining out by **15%** will satisfy your savings milestone early and reduce sodium variables.
*   **Recommended Action**: Allocate 30 minutes to complete the 'AWS solutions architect' milestone today to stay on Q4 targets.`,
      isSimulated: true,
    });
  }

  try {
    const prompt = `Formulate a concise "LifeOS Morning Intelligence Briefing" for Alex.
Current Metrics:
- Overall Life Score: 78/100
- Job Readiness: 92% (Senior Frontend Frontend role)
- Underway certification: AWS Solutions Architect (68% complete)
- Burnout Risk: 82% (Critical Attention)
- Financial Score: 88 (Savings target 46% completed)

Format as a highly premium, clean Markdown brief containing exactly 3 bullet points pointing out Career Optimizations, Wellness/Burnout risks, and Financial recommendations under a short motivational title header. Keep it extremely compact, professional, and clear.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    return res.json({
      briefing: response.text || "Your system is operating within normal boundaries. No anomalies detected.",
      isSimulated: false,
    });
  } catch (error: any) {
    console.error("Error creating Gemini briefing:", error);
    res.status(500).json({ error: "Could not generate briefing" });
  }
});

// Start server and handle packaging
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[LifeOS] Server listening on http://localhost:${PORT}`);
  });
}

startServer();
