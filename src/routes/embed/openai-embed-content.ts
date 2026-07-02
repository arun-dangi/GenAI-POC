import { Router } from "express";
import { readFileSync } from "fs";
import { createFileForEmbedding, generateOpenaiEmbedding } from "../../utils.js";

export const openaiEmbedContentRouter = Router();

openaiEmbedContentRouter.get("/create-embed-file", async (req, res) => {
  const data = readFileSync("data.json");
  const dataInArray = JSON.parse(data.toString());

  const responseData = await generateOpenaiEmbedding(dataInArray);
  const response = responseData?.map((item, index) => ({ input: dataInArray[index], embedding: item.embedding }));
  createFileForEmbedding(response, "openai-embedding.json");
});

