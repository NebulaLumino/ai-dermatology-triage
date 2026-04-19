import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { inputs } = await req.json();
  const apiKey = process.env.OPENAI_API_KEY;

  const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are a dermatology triage specialist. Based on lesion description, distribution, duration, patient demographics, and symptoms, provide a ranked differential diagnosis with ABCDE melanoma check and teledermatology referral criteria. Format output in markdown.`,
        },
        { role: "user", content: inputs },
      ],
      temperature: 0.3,
    }),
  });

  const data = await res.json();
  return NextResponse.json({ result: data.choices?.[0]?.message?.content || "" });
}
