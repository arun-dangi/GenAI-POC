import { Router } from "express";
import { geminiClient } from "../../aiClients.js";

export const geminiGenerateTextRouter = Router();

geminiGenerateTextRouter.post("/", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    const response = await geminiClient.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt ?? "Describe indian politics in limited words",
      config: {
        temperature: 2.0,
      },
    });
    res.json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate text with Gemini" });
  }
});

