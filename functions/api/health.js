export async function onRequestGet({ env }) { return Response.json({ ok: true, service: "InviLove", aiConfigured: Boolean(env.GROQ_API_KEY) }); }
