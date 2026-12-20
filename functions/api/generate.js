export async function onRequestPost({ request, env }) {
  try {
    if (!env.GROQ_API_KEY) {
      return Response.json({ error: "Groq API key is not configured in Cloudflare Pages environment variables." }, { status: 503 });
    }
    const body = await request.json();
    const clip = (value, max = 160) => String(value || "").slice(0, max);
    const names = Array.isArray(body.names) ? body.names.map(x => clip(x, 80)).join(" and ") : "";
    const details = [
      body.date ? `Date: ${clip(body.date, 30)}` : "",
      body.time ? `Time: ${clip(body.time, 30)}` : "",
      body.venue ? `Venue: ${clip(body.venue)}` : "",
      body.host ? `Hosted by: ${clip(body.host, 120)}` : ""
    ].filter(Boolean).join("\n");
    const prompt = `Write one polished, original invitation message for a ${clip(body.occasion, 80) || "celebration"}.
Names: ${names || "not supplied"}
${details}
Tone: warm, elegant, concise, culturally respectful. Do not invent missing details. Return only the invitation message, 45-85 words.`;
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.75,
        max_tokens: 180
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("Groq API error", upstream.status, data?.error?.message);
      return Response.json({ error: "Groq could not generate the invitation. Check the configured model and API key." }, { status: 502 });
    }
    const message = data?.choices?.[0]?.message?.content?.trim();
    if (!message) return Response.json({ error: "Groq returned an empty invitation." }, { status: 502 });
    return Response.json({ message });
  } catch (error) {
    console.error("Invitation generation failed", error);
    return Response.json({ error: "Invitation writing is temporarily unavailable." }, { status: 500 });
  }
}
