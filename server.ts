import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI Client
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Google GenAI client successfully initialized");
  } catch (error) {
    console.error("Failed to initialize Google GenAI SDK client:", error);
  }
} else {
  console.warn("GEMINI_API_KEY not found or holds placeholder value. Operating in Simulated Casting mode.");
}

// REST Backend API Endpoint
app.post("/api/caster/evaluate", async (req, res) => {
  const { firstName, lastName, city, country, heightCm, weightKg, instagram, message } = req.body;

  if (!firstName || !lastName || !heightCm) {
    res.status(400).json({ error: "Missing required profile parameters." });
    return;
  }

  const applicantProfileInfo = `
    Name: ${firstName} ${lastName}
    Location: ${city}, ${country}
    Height: ${heightCm} cm
    Weight: ${weightKg || 'Not specified'} kg
    Instagram: ${instagram || 'None'}
    Applicant Ambitions: ${message || 'No custom message.'}
  `;

  // If Gemini client is ready
  if (ai) {
    try {
      console.log(`Analyzing application model submission for: ${firstName} ${lastName}`);
      const promptText = `Evaluate this aspiring African fashion model's profile parameters as the Head Casting Director of AURA Models Africa (inspired by Ford Models' strict, high-fashion editorial standards). Be highly professional, realistic yet encouraging. Highlight specific fashion potential, suggest their perfect division, suggest suitable African and global fashion hubs, and offer practical, highly actionable tips.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { text: promptText },
          { text: applicantProfileInfo }
        ],
        config: {
          systemInstruction: "You are the Head Casting Director at AURA Models Africa. You evaluate submissions with professional runway-director style. Keep assessments elegant, constructive, structured, and realistic. Never make false promises; emphasize hard work and preparation.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              evaluation: {
                type: Type.STRING,
                description: "Overarching high-fashion potential review as a professional statement."
              },
              score: {
                type: Type.INTEGER,
                description: "Casting raw alignment score (between 40 and 100) based on suitability for high fashion modeling."
              },
              feedback: {
                type: Type.STRING,
                description: "Direct encouraging recommendation addressing the applicant personally."
              },
              recommendedDivision: {
                type: Type.STRING,
                description: "Choose exactly one: 'AURA Women', 'AURA Men', 'AURA Curve', or 'AURA New Gen'."
              },
              suitableMarkets: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Ideal fashion market cities, e.g. ['Paris', 'Cape Town', 'Lagos', 'Milan', 'New York']."
              },
              tips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 concrete recommendations, e.g. ['Practice posturing', 'Create neutral polaroids', 'Build digital comp cards']."
              }
            },
            required: ["evaluation", "score", "feedback", "recommendedDivision", "suitableMarkets", "tips"]
          }
        }
      });

      const responseText = response.text;
      if (responseText) {
        res.json(JSON.parse(responseText.trim()));
        return;
      }
    } catch (apiError) {
      console.error("Gemini model execution error:", apiError);
    }
  }

  // Graceful High-Fidelity Simulation Fallback
  console.log("Using static template casting evaluation strategy (No key or Model error)");
  
  // Calculate a mock score based on profile metrics
  let calculatedScore = 75;
  let recommendedDiv = "AURA New Gen";
  if (heightCm >= 175) {
    calculatedScore += 10;
    recommendedDiv = heightCm >= 178 ? "AURA Women" : "AURA New Gen";
  }
  if (heightCm >= 184) {
    recommendedDiv = "AURA Men";
  }
  if (weightKg > 75 && heightCm >= 172) {
    recommendedDiv = "AURA Curve";
  }

  const simulatedResponse = {
    evaluation: `Outstanding initial submission from ${city}. A physical stature of ${heightCm}cm holds promising foundations for structural styling and movement. Looking forward to review of physical digital polaroids.`,
    score: Math.min(100, Math.max(45, calculatedScore)),
    feedback: `Bonjour ${firstName}, we appreciate your direct submission to AURA Models Africa. Your presence highlights the striking potential representing our continent. Your stated heights and interest in modeling suggest you are a strong match for editorial training.`,
    recommendedDivision: recommendedDiv,
    suitableMarkets: ["Lagos", "Cape Town", "Paris", "Johannesburg"],
    tips: [
      "Wear minimal, form-fitting black attire and record a 15-second neutral walking video.",
      "Capture polaroids with zero makeup, pulled back hair, under soft natural daylight.",
      "Work on spinal posturing, walking stability, and building a high-fashion gaze."
    ]
  };

  res.json(simulatedResponse);
});

// Setup Vite Dev and Static Serve Middlewares
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted");
  } else {
    // Production state
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static files directory served");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AURA models server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Server bootstrapping error:", err);
});
