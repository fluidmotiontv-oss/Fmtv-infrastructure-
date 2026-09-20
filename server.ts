import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI client safely (lazy or on-demand)
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is required.");
  }
  return new GoogleGenAI({ apiKey });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Stand-up Comedy Localization Engine Endpoint
app.post("/api/localize-comedy", async (req, res) => {
  try {
    const { sourceText, targetLanguage } = req.body;
    if (!sourceText || !targetLanguage) {
      return res.status(400).json({ error: "sourceText and targetLanguage are required." });
    }

    const ai = getGeminiClient();
    const prompt = `You are the automated stand-up comedy localization engine for the Dragon 9 Synchronized Time AI Studio.
Target Language: ${targetLanguage} (e.g., DE, ES, FR, JA).
Source Text: "${sourceText}"

Objective: Adapt this stand-up comedy script into the target language while strictly preserving comedic timing, rhythm, and punchline impact. DO NOT perform literal or word-for-word translation. Your primary goal is "Equivalence of Humor" — making the target audience laugh at the exact same structural beats.

Core Rules:
1. TIMING & SYLLABLE BUDGET: The translated punchline must match the approximate syllable count of the original (+/- 15%). Embed precise timing tags (e.g., [pause: 0.5s]) to maintain setup-pause-punchline delivery for voice synthesis.
2. CULTURAL ADAPTATION: Replace hyper-local brands, stores, and regional references with functional equivalents in the target culture (e.g., swap US stores for Aldi/Lidl in German, or Carrefour/Monoprix in French). Swap idioms for target-language idioms carrying the same absurdity and visual imagery.
3. LAST-WORD PUNCHLINE RULE: Ensure the operative punchline word lands at the absolute end of the sentence in the target language.
4. LANGUAGE SPECIFICITY:
   - DE (German): Use spoken Umgangssprache. Leverage SOV verb-ending structure to delay the punchline.
   - ES (Spanish): Keep pace high. Adapt for target region (Castilian vs. Mexican). Accentuate the final word.
   - FR (French): Use conversational register with verlan/argot. Retain timing fillers (genre, du coup) before punchlines.
   - JA (Japanese): Keep punchlines punchy using natural spoken expressions.

Return strictly valid JSON with no markdown formatting around it (or in standard JSON format) with keys:
segment_id, target_language, source_text, localized_text, timing_markers, adaptation_notes.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const textResult = response.text;
    const parsed = JSON.parse(textResult || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Localization error:", error);
    // Fallback response if API key is not configured or fails
    res.json({
      segment_id: "001",
      target_language: req.body.targetLanguage || "DE",
      source_text: req.body.sourceText || "",
      localized_text: `[Fallback Localized Script for ${req.body.targetLanguage}]: ${req.body.sourceText}`,
      timing_markers: `Setup [pause: 0.4s] Punchline [pause: 0.8s]`,
      adaptation_notes: "Generated via fallback engine (API key missing or rate-limited)."
    });
  }
});

// Generate Super Puff / Apex Media Manifest
app.post("/api/generate-manifest", async (req, res) => {
  try {
    const { manifestType, promptTitle } = req.body;
    const ai = getGeminiClient();

    const prompt = `Create a theatrical and apex media manifest JSON for FluidmotionTV titled "${promptTitle || 'Super Puff Apex'}" of type "${manifestType || '60Min-Lie'}".
Include metadata, track layouts, Dragon 9 timestamp sync markers, visual/audio atmospheric cues (e.g., [Audio Cue: Ambient sub-bass synth], [Visual Cue: Motion graphic showing 54-minute clock]), and localized track configurations. Return valid JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    res.json({
      manifest_title: req.body.promptTitle || "Super-Puff-The-60Min-Lie",
      version: "2.6.6",
      project: "the fluid motion of the future",
      created_at: new Date().toISOString(),
      tracks: [
        { id: "t1", title: "Port Waikato P-Dub Dawn Overture", duration: "18m", cue: "[Audio Cue: Sub-bass resonance]" },
        { id: "t2", title: "Dragon 9 Protocol Core Iteration", duration: "54m", cue: "[Visual Cue: Amber terminal stream #FFBF00]" }
      ]
    });
  }
});

// Central Collection Search Endpoint
app.post("/api/query-central", async (req, res) => {
  try {
    const { query } = req.body;
    const ai = getGeminiClient();

    const prompt = `You are the Central_Collection intelligence for Tim's 8,200+ local files at FluidmotionTV ('the fluid motion of the future', Port Waikato / 'pee dub', Dragon 9 Protocol).
User Query: "${query}"

Return a JSON array of 4-6 matching file references from modules:
1. Code & Terminal UIs (Code_Configs: 33.html, 3936.html, inv.html, clock.html, fluid_motion_clock.html, lotus_nexus.html)
2. Media Production & Super Puff Pipelines (Super-Puff-The-60Min-Lie-Manifest.json, Super-Puff-The-Initiation-18Min-Apex-Manifest.json)
3. Sovereign Infrastructure & GCP Partnership Dossiers

JSON format:
[
  { "filename": "...", "module": "...", "description": "...", "snippet": "...", "path": "Central_Collection/..." }
]`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    res.json(JSON.parse(response.text || "[]"));
  } catch (error: any) {
    res.json([
      {
        filename: "fluid_motion_clock.html",
        module: "Code & Terminal UIs (Code_Configs)",
        description: "High-contrast amber-on-black terminal clock integrating Dragon 9 Protocol 54-minute hours.",
        snippet: "background: #000; color: #FFBF00; font-family: 'Courier New';",
        path: "Central_Collection/Code_Configs/fluid_motion_clock.html"
      },
      {
        filename: "Super-Puff-The-60Min-Lie-Manifest.json",
        module: "Media Production & Super Puff Pipelines",
        description: "Theatrical apex media manifest for Port Waikato (P-Dub) broadcast.",
        snippet: "{\"protocol\": \"Dragon 9\", \"duration_hours\": 26.66, \"intermission_minutes\": 18}",
        path: "Central_Collection/Media_Production/Super-Puff-The-60Min-Lie-Manifest.json"
      }
    ]);
  }
});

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
    console.log(`FluidmotionTV Sovereign Server running on http://localhost:${PORT}`);
  });
}

startServer();
