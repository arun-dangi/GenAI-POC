import { Router } from "express";
import { openaiClient } from "../../aiClients.js";

export const openaiGenerateTextRouter = Router();

openaiGenerateTextRouter.post("/", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    const response = await openaiClient.responses.create({
      model: "gpt-4o-mini",
      input: prompt ?? "What is the capital of France?",
    });
    res.json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate text with OpenAI" });
  }
});

