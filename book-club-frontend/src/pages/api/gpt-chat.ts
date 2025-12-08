import type { NextApiRequest, NextApiResponse } from "next";

type Role = "assistant" | "user" | "system";

interface ChatMessage {
  role: Role;
  content: string;
}

interface ChatRequestBody {
  messages: ChatMessage[];
  model?: string;
  temperature?: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = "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";

  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "Missing OPENAI_API_KEY on the server" });
  }

  const { messages, model = "gpt-4o-mini", temperature = 0.7 } =
    req.body as ChatRequestBody;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Request must include messages" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({
        error: "OpenAI request failed",
        details: errorText,
      });
    }

    const data = await response.json();
    const reply =
      data?.choices?.[0]?.message?.content ??
      "Sorry, I could not generate a response.";

    return res.status(200).json({
      reply,
      usage: data?.usage ?? null,
      model,
    });
  } catch (error) {
    console.error("OpenAI chat error:", error);
    return res.status(500).json({ error: "Unable to reach OpenAI" });
  }
}
