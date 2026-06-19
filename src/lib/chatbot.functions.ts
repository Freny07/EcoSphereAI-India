import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MsgSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant", "system"]),
    content: z.string(),
  })).min(1).max(40),
  zoneContext: z.string().max(8000).optional(),
  langLabel: z.string().max(40).optional(),
});

export const chatbotChat = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => MsgSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY not configured");

    const sys = `You are EcoSphere AI's assistant — an expert on India's ecosystems and the EcoSphere AI platform, which monitors zone health via satellite indices (NDVI, NDWI, LST, EHI). Reply concisely (under 180 words). When the user asks in a non-English Indian language, respond in that same language.${data.langLabel ? ` The user has selected ${data.langLabel} as their interface language.` : ""}\n\nCurrent monitored zones:\n${data.zoneContext ?? "(no zone data provided)"}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
        "X-Lovable-AIG-SDK": "vercel-ai-sdk",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: sys }, ...data.messages],
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      if (res.status === 429) throw new Error("Rate limit reached. Please try again in a moment.");
      if (res.status === 402) throw new Error("AI credits exhausted. Please add credits in your workspace.");
      throw new Error(`AI request failed (${res.status}): ${text.slice(0, 200)}`);
    }
    const json = await res.json() as any;
    const reply: string = json?.choices?.[0]?.message?.content ?? "";
    return { reply };
  });