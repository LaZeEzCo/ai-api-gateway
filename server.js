import express from "express";
import { askOpenAI } from "./providers/openai.js";
import { askMock } from "./providers/mock.js";

const app = express();
app.use(express.json());

app.post("/ask", async (req, res) => {
  const { provider, prompt } = req.body;

  try {
    let response;

    if (provider === "openai") {
      response = await askOpenAI(prompt);
    } else {
      response = askMock(prompt);
    }

    res.json({ response });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Gateway running on port 3000");
});