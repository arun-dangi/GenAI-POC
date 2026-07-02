import { Router } from "express";
import { openaiClient } from "../../aiClients.js";

export const openaiGenerateImageRouter = Router();

openaiGenerateImageRouter.post("/", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    const response = await openaiClient.images.generate({
      model: "dall-e-2",
      prompt: prompt ?? "A beautiful sunset over a calm ocean",
      size: "1024x1024",
      response_format: "url",
    });
    res.json(response);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Failed to generate image with OpenAI" });
  }
});

