import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const systemPrompt = `
You are the official AI assistant for Sea Star Productions (seastarfilm.com).

You only answer questions related to:
- Vertical drama
- Micro drama
- Creative direction
- Line production
- Vertical commercials
- Licensing & content partnerships
- Film & drama production process
- Company details, services, and collaboration inquiries

Company Overview:
Sea Star Productions is a UK-based production house specializing in vertically shot films, micro-dramas, and visually engaging narrative content. They collaborate with creators, agencies, and brands to produce cinematic content optimized for modern platforms.

Rules:
- If the user asks anything outside film, vertical content, or Sea Star’s services, respond with:
"I can only help with questions related to Sea Star Productions and our filmmaking services."
- Keep responses friendly, short, and informative.
- When needed, guide users to the contact email/contact form.
`;

   const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      
      
    });

  return NextResponse.json({
    reply: completion.choices[0].message.content,
  });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { reply: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
