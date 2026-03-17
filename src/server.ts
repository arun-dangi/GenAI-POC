import express, { type Request, type Response } from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const openaiKey = process.env.OPENAI_API_KEY;

const apiClient = new OpenAI({
  apiKey: openaiKey,
});

const response = await apiClient.responses.create({
  model: "gpt-4o-mini",
  input: "What is the capital of France?",
});

app.listen(3000, () => {
  console.log("Server is running on port 3000", response.usage);
});



