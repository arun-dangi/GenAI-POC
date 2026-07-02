import { Router } from "express";
import { geminiClient } from "../../aiClients.js";
import { readFileSync } from "fs";
import { createFileForEmbedding, generateGeminiEmbedding } from "../../utils.js";

export const geminiEmbedContentRouter = Router();

geminiEmbedContentRouter.post("/", async (req, res) => {
  try {
    const { contents } = req.body as { contents?: string[] };
    const response = await geminiClient.models.embedContent({
      model: "gemini-embedding-001",
      contents: contents ?? ["dog", "apple", "cat"],
      config: {},
    } as any);
    res.json(response);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Failed to generate embeddings with Gemini" });
  }
});

geminiEmbedContentRouter.get("/", async (req, res) => {
  const response = await geminiClient.models.embedContent({
    model: "gemini-embedding-001",
    contents: ["dog", "apple", "cat"],
    config: {

    }
  })

  console.log(response.embeddings?.map(e => JSON.stringify(e.values, null, 1)));

});

geminiEmbedContentRouter.get("/create-embed-file", async (req, res) => {
  const data = readFileSync("data.json");
  const dataInArray = JSON.parse(data.toString());

  const responseData = await generateGeminiEmbedding(dataInArray);
  const response = responseData?.map((item, index) => ({ input: dataInArray[index], embedding: item.values }));
  createFileForEmbedding(response, "gemini-embedding.json");
});

geminiEmbedContentRouter.get("/find-similarity", async (req, res) => {
  const data = readFileSync("gemini-embedding.json");
  const embedData: Array<{ input: string; embedding: Array<number> }> = JSON.parse(data.toString());

  let suggestion: any = await generateGeminiEmbedding(req.query?.search);
  suggestion = suggestion[0]?.values;
  
  const similarity = embedData.map((data) => {
    const embedding = data.embedding;
    return embedding.map((_, index) => {
      return embedding[index] ?? 1 * suggestion[index];
    }).reduce((acc, item) => acc + item, 0);
  });

  const response = similarity.map((_, index) => ({
    input: embedData[index]?.input,
    value: similarity[index]
  })).sort((a,b) => (b.value as number) - (a.value as number))

  return res.json(response);
});

