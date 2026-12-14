// Cloudflare Worker: a tiny relay between the web version of Melody behind the story and Gemini.
// The page never holds the API key; this Worker adds it from a secret (GEMINI_API_KEY).
//
// Setup (Cloudflare dashboard ▸ Workers & Pages ▸ Create ▸ Worker):
//   1. Paste this file as the Worker's code and deploy.
//   2. Settings ▸ Variables and Secrets ▸ add a Secret named GEMINI_API_KEY.
//   3. Put the Worker's address (https://xxx.workers.dev) in ai_proxy.txt at the root of the site.

const ALLOWED_ORIGINS = [
  "https://ychuan220.github.io",
];
const ALLOWED_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash"];
const MAX_BODY = 2_000_000; // bytes; one 768 px JPEG plus the prompt is far below this

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": allowed ? origin : ALLOWED_ORIGINS[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST" || !allowed) return new Response("Forbidden", { status: 403, headers: cors });

    const match = new URL(request.url).pathname.match(/^\/v1beta\/models\/([\w.-]+):generateContent$/);
    if (!match || !ALLOWED_MODELS.includes(match[1])) return new Response("Not found", { status: 404, headers: cors });

    const body = await request.text();
    if (body.length > MAX_BODY) return new Response("Too large", { status: 413, headers: cors });

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${match[1]}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body,
      },
    );
    return new Response(upstream.body, {
      status: upstream.status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  },
};
