import { Router } from "express";
import { readFileSync } from "fs";
import { geminiClient } from "../../aiClients.js";

export const geminiDescribeFromImageRouter = Router();

geminiDescribeFromImageRouter.post("/", async (req, res) => {
  try {
    const base64Img = readFileSync("arun.png", { encoding: "base64" });
    const response = await geminiClient.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [
        {
          inlineData: {
            mimeType: "image/png",
            data: base64Img,
          },
        },
        {
          text: "grab text from image and describe person in image",
        },
      ],
    } as any);
    // Keeping close to original example which used response.text
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const anyResponse = response as any;
    res.send(anyResponse.text ?? anyResponse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to process image with Gemini" });
  }
});


geminiDescribeFromImageRouter.get("/", async (req, res) => {
  const base64Img = readFileSync("arun.png", { encoding: "base64" })
  const response = await geminiClient.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: [{
      inlineData: {
        mimeType: "image/png",
        data: base64Img,
      },

    }, {
      text: "grab text from image and describe person in image"
    }],
  });

  // for await (const chunk of response) {
  //   const content = chunk.text;
  //   res.write(content);
  // }
  res.send(`<html>
    <body>
      <h1>Gen AI with Nodejs</h1>
      <form action="/generate" method="post">
        <input type="text" name="prompt" placeholder="Enter your prompt" />
        <button type="submit">Submit</button>
        <p>${response.text}</p>
      </form>
    </body>
  </html>`);
});

