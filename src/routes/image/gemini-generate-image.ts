import { Router } from "express";
import { writeFileSync } from "fs";
import { geminiClient } from "../../aiClients.js";

export const geminiGenerateImageRouter = Router();

geminiGenerateImageRouter.post("/", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    const response = await geminiClient.models.generateImages({
      model: "gemini-2.5-flash-lite",
      prompt: prompt ?? "new dog breed of india",
      config: {
        numberOfImages: 1,
      },
    } as any);
    const buffer = Buffer.from(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (response as any).generatedImages?.[0]?.image?.imageBytes ?? "",
      "base64"
    );
    writeFileSync("temp-img.png", buffer);
    res.send(buffer);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Failed to generate image with Gemini" });
  }
});

geminiGenerateImageRouter.get("/", async (req, res) => {
  const response = await geminiClient.models.generateImages({
    model: "gemini-2.5-flash-lite",
    prompt: "new dog breed of india",
    config: {
      numberOfImages: 1,
    }
  });
  const buffer = Buffer.from(response.generatedImages?.[0]?.image?.imageBytes ?? "", "base64");
  writeFileSync("temp-img.png", buffer);
  res.send(buffer)
});

