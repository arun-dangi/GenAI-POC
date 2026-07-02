import { writeFileSync } from "fs";
import { geminiClient, openaiClient } from "./aiClients.js";

export async function generateGeminiEmbedding(input: any) {
    const response = await geminiClient.models.embedContent({
        model: "gemini-embedding-001",
        contents: input,
    });
    return response.embeddings;
}

export async function generateOpenaiEmbedding(input: any) {
    const response = await openaiClient.embeddings.create({
        input,
        model: "text-embedding-3-small"
    });

    return response.data
}

export function createFileForEmbedding(data: any, file: string) {
    const buffer = Buffer.from(JSON.stringify(data))
    writeFileSync(file, buffer);
}