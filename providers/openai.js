import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "PASTE-YOUR-REAL-KEY-HERE"
});

export async function askOpenAI(prompt) {
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: prompt }
    ]
  });

  return res.choices[0].message.content;
}