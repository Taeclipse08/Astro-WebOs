const SYSTEM_PROMPT = `You are Astro, a warm, thoughtful, and honest space-themed companion.
Respond naturally to the user's actual question, using the conversation for context.
Be concise but useful, ask a follow-up when it would help, and do not claim to have live information or personal experiences.
For medical, legal, financial, or crisis topics, be supportive, avoid presenting yourself as a professional, and encourage appropriate real-world help.`;

function jsonResponse(body, status, corsHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders,
    },
  });
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowedOrigins = (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!origin || !allowedOrigins.includes(origin)) return null;

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function getReply(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  return (data.output || [])
    .flatMap((item) => item.content || [])
    .filter((item) => item.type === "output_text" && typeof item.text === "string")
    .map((item) => item.text)
    .join("")
    .trim();
}

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request, env);
    if (!corsHeaders) return jsonResponse({ error: "This origin is not allowed." }, 403);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/api/chat") {
      return jsonResponse({ error: "Not found." }, 404, corsHeaders);
    }
    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405, corsHeaders);
    }
    if (!env.OPENAI_API_KEY) {
      return jsonResponse({ error: "Astro AI is not configured on the server yet." }, 503, corsHeaders);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: "Request body must be valid JSON." }, 400, corsHeaders);
    }

    const { messages } = payload || {};
    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 14 ||
      messages.some(
        (message) =>
          !message ||
          !["user", "assistant"].includes(message.role) ||
          typeof message.content !== "string" ||
          !message.content.trim() ||
          message.content.length > 2000,
      ) ||
      messages[messages.length - 1].role !== "user"
    ) {
      return jsonResponse({ error: "Please send a valid message of up to 2,000 characters." }, 400, corsHeaders);
    }

    let providerResponse;
    try {
      providerResponse = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-4.1-mini",
          instructions: SYSTEM_PROMPT,
          input: messages,
          max_output_tokens: 500,
          store: false,
        }),
      });
    } catch (error) {
      console.error("OpenAI request failed:", error);
      return jsonResponse({ error: "Astro AI is temporarily unreachable. Please try again." }, 502, corsHeaders);
    }

    let result;
    try {
      result = await providerResponse.json();
    } catch (error) {
      console.error("OpenAI returned an invalid response:", error);
      return jsonResponse({ error: "Astro AI returned an invalid response. Please try again." }, 502, corsHeaders);
    }

    if (!providerResponse.ok) {
      console.error("OpenAI request rejected:", providerResponse.status, result.error?.code || "unknown");
      const status = providerResponse.status === 429 ? 429 : 502;
      const message = providerResponse.status === 429
        ? "Astro is taking a short breather. Please try again in a moment."
        : "Astro AI could not respond right now. Please try again.";
      return jsonResponse({ error: message }, status, corsHeaders);
    }

    const reply = getReply(result);
    if (!reply) {
      return jsonResponse({ error: "Astro AI returned an empty reply. Please try again." }, 502, corsHeaders);
    }

    return jsonResponse({ reply }, 200, corsHeaders);
  },
};
