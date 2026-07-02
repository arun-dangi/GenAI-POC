import express from "express";

import { openaiGenerateTextRouter } from "./routes/text/openai-generate-text.js";
import { geminiGenerateTextRouter } from "./routes/text/gemini-generate-text.js";
import { geminiDescribeFromImageRouter } from "./routes/image/gemini-describe-from-image.js";
import { geminiGenerateImageRouter } from "./routes/image/gemini-generate-image.js";
import { openaiGenerateImageRouter } from "./routes/image/openai-generate-image.js";
import { openaiTtsRouter } from "./routes/audio/openai-tts.js";
import { geminiEmbedContentRouter } from "./routes/embed/gemini-embed-content.js";
import {openaiEmbedContentRouter} from './routes/embed/openai-embed-content.js';

const app = express();
app.use(express.json());

// Text routes
app.use("/text/openai-generate", openaiGenerateTextRouter);
app.use("/text/gemini-generate", geminiGenerateTextRouter);

// Image routes
app.use("/image/gemini-describe-from-image", geminiDescribeFromImageRouter);
app.use("/image/gemini-generate", geminiGenerateImageRouter);
app.use("/image/openai-generate", openaiGenerateImageRouter);

// Audio routes
app.use("/audio/openai-tts", openaiTtsRouter);

// Embedding routes
app.use("/embed/gemini-embed-content", geminiEmbedContentRouter);
app.use("/embed/openai-embed-content", openaiEmbedContentRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});




