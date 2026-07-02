import { Router } from "express";
import { openaiClient } from "../../aiClients.js";

export const openaiTtsRouter = Router();

openaiTtsRouter.post("/", async (req, res) => {
  try {
    const { text } = req.body as { text?: string };
    const response = await openaiClient.audio.speech.create({
      model: "gpt-4o-mini-tts",
      input: text ?? "Hello, world!",
      voice: "coral",
      response_format: "mp3",
    });
    res.json(response);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Failed to generate speech with OpenAI" });
  }
});

