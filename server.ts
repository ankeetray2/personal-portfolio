/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Set higher payload size limit for base64 image streams
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Shared lazy-initialized Gemini SDK client
  let aiClient: any = null;

  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is defined but has no value. Configure it in the Secrets panel inside the AI Studio UI.");
    }
    if (!aiClient) {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // Secure API key configuration check endpoint
  app.get("/api/gemini/ready", (req, res) => {
    const hasKey = typeof process.env.GEMINI_API_KEY === "string" && process.env.GEMINI_API_KEY.trim().length > 0;
    return res.json({ ready: hasKey });
  });

  // Real-time AI System Synthesis Route
  app.post("/api/gemini/synthesize-system", async (req, res) => {
    try {
      const { problem } = req.body;
      if (!problem || typeof problem !== "string" || problem.trim().length === 0) {
        return res.status(400).json({ error: "A clear system problem statement is required." });
      }

      const hasKey = typeof process.env.GEMINI_API_KEY === "string" && process.env.GEMINI_API_KEY.trim().length > 0;
      if (!hasKey) {
        return res.status(401).json({
          error: "API Key Not Available",
          message: "Please configure your GEMINI_API_KEY in the AI Studio Settings secrets panel to utilize full synthesis capabilities."
        });
      }

      const client = getGeminiClient();

      const systemPrompt = `You are a legendary Principal Systems Architect and Lead Financial Compliance Engineer. 
Design an elegant, highly scalable, and production-grade software system context that directly solves the user's B2B, heavy-industry, or financial-compliance problem.

Your design must speak the raw, precise engineering language of a Principal Engineer at Stripe and a FAANG Staff Engineer (using terms like reentrancy guards, idempotency locks, WAL indexes, Jaro-Winkler fuzzy matching, Protobuf compression over gRPC, ledger immutability, and BIP-44 key hierarchies). Avoid generic fluffy marketing terminology. Be concrete and highly detailed.

For the proposed system, generate a structured design JSON containing:
1. An evocative, technical name (e.g. 'Veridian Heavy-Cargo Orchestrator')
2. A single-sentence engineering core value proposition
3. A highly technical overview paragraph explaining horizontal scaling boundaries, network tiers, and cache policies
4. An array of 5 exact components with specific categories, Specs (exactly 3 highly concrete, low-level specifications), typical system latency benchmarks, and exact network protocols used (e.g. secure TCP, WebSockets, gRPC, HTTPS Client)
5. An array of 4 data flow paths describing how data is channeled between these components
6. A deep paragraph detailing the precise 'Fiduciary Path' (how standard fiat or USD/USDC stablecoins are handled securely, indicating Plaid credentials, ACH settlement speeds, bank reserves, ledger accounts, and token mint/burn logic)
7. A paragraph on 'Risk Mitigation & Compliance Controls' details (exactly how failure domains, data loss, reentrancy attacks, fraud patterns, and OFAC/national sanction checks are handled)`;

      console.log(`Firing System Synthesis via Gemini for problem: "${problem.substring(0, 50)}..."`);

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { text: systemPrompt },
          { text: `Design a system solving this exact problem statement: "${problem}"` }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              tagline: { type: "STRING" },
              overview: { type: "STRING" },
              components: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    name: { type: "STRING" },
                    category: { type: "STRING" },
                    specs: {
                      type: "ARRAY",
                      items: { type: "STRING" }
                    },
                    latency: { type: "STRING" },
                    protocol: { type: "STRING" }
                  },
                  required: ["name", "category", "specs", "latency", "protocol"]
                }
              },
              dataFlow: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    from: { type: "STRING" },
                    to: { type: "STRING" },
                    label: { type: "STRING" }
                  },
                  required: ["from", "to", "label"]
                }
              },
              fiduciaryPath: { type: "STRING" },
              riskMitigation: { type: "STRING" }
            },
            required: [
              "title", "tagline", "overview", "components", "dataFlow", "fiduciaryPath", "riskMitigation"
            ]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response payload returned by Gemini.");
      }

      const synthesizedData = JSON.parse(responseText.trim());
      return res.json({
        success: true,
        data: synthesizedData
      });

    } catch (err: any) {
      console.error("Critical System Synthesis failure:", err);
      return res.status(500).json({
        error: "System Synthesis Failed",
        message: err.message || "An exception occurred inside the server-side AI compilation engine."
      });
    }
  });

  // Main Image Creation & Editing Route
  app.post("/api/gemini/generate-image", async (req, res) => {
    try {
      const { prompt, model, aspectRatio, imageSize, base64Image, mimeType } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "The prompt text is required to generate or edit an image." });
      }

      // Check key state
      if (!process.env.GEMINI_API_KEY) {
        return res.status(401).json({ 
          error: "API Key Missing", 
          message: "Please configure your GEMINI_API_KEY in the Settings > Secrets configuration panel of AI Studio." 
        });
      }

      const client = getGeminiClient();

      // Setup models & arguments standard names
      let targetModel = "gemini-3.1-flash-image";
      const modelValue = String(model || "").toLowerCase();
      
      if (modelValue.includes("pro-image") || modelValue.includes("gemini-3-pro")) {
        targetModel = "gemini-3-pro-image";
      } else if (modelValue.includes("flash-image") || modelValue.includes("gemini-3.1-flash")) {
        targetModel = "gemini-3.1-flash-image";
      }

      const parts: any[] = [];

      // If this is an EDIT operation (we received an input image)
      if (base64Image) {
        const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
        parts.push({
          inlineData: {
            data: cleanBase64,
            mimeType: mimeType || "image/png"
          }
        });
      }

      // Always push prompt
      parts.push({ text: prompt });

      // Determine dimensions / configs
      const config: any = {};
      const chosenSize = imageSize || "1K"; // 1K, 2K, 4K
      const chosenRatio = aspectRatio || "1:1"; // 1:1, 16:9, etc.

      config.imageConfig = {
        aspectRatio: chosenRatio,
        imageSize: chosenSize
      };

      console.log(`Instructing Gemini Model [${targetModel}] for Image Generation parameters:`, {
        aspectRatio: chosenRatio,
        imageSize: chosenSize,
        isEditing: !!base64Image
      });

      const response = await client.models.generateContent({
        model: targetModel,
        contents: { parts: parts },
        config: config
      });

      let finalBase64: string | null = null;
      let textFeedback = "";

      if (response?.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData?.data) {
            finalBase64 = part.inlineData.data;
          } else if (part.text) {
            textFeedback += part.text;
          }
        }
      }

      if (!finalBase64) {
        return res.status(502).json({
          error: "Empty Generation Output",
          message: textFeedback || "Gemini successfully processed the request but returned an empty response without an image payload."
        });
      }

      return res.json({
        success: true,
        imageData: `data:image/png;base64,${finalBase64}`,
        rawBase64: finalBase64,
        modelUsed: targetModel,
        textFeedback: textFeedback || null
      });

    } catch (err: any) {
      console.error("Gemini API generation error:", err);
      return res.status(500).json({
        error: "Generation Failed",
        message: err.message || "An exception occurred inside the server-side Google GenAI handler."
      });
    }
  });

  // Setup the SPA pipeline
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite middleware inside Express container.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving compiled static assets from dist folder.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fullstack container listening on port ${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Critical failure during backend container startup:", err);
  process.exit(1);
});
