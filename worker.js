// Cloudflare Worker: serves the static site (via the ASSETS binding) and the two API routes.
import { onRequestPost as generate } from "./functions/api/generate.js";
import { onRequestGet as health } from "./functions/api/health.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/generate") {
      if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405 });
      return generate({ request, env });
    }
    if (pathname === "/api/health") return health({ env });
    return env.ASSETS.fetch(request);
  }
};
