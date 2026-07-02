import dotenv from "dotenv";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const openaiKey = process.env.OPENAI_API_KEY;
const geminiKey = process.env.GEMINI_API_KEY ?? "";

export const openaiClient = new OpenAI({
  apiKey: openaiKey,
});

export const geminiClient = new GoogleGenAI({ apiKey: geminiKey });

