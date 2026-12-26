const ALLOWED_ORIGIN = "https://pandyarutvik003-a11y.github.io";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    const headers = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers });

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (request.method === "GET") {
      return json({ status: "Gujarat Teacher AI backend ready" });
    }

    if (origin && origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed" }, 403);
    }

    const url = new URL(request.url);

    if (url.pathname !== "/chat" || request.method !== "POST") {
      return json({ error: "Invalid endpoint" }, 404);
    }

    if (!env.OPENAI_API_KEY) {
      return json({ error: "API key missing" }, 500);
    }

    try {
      const body = await request.json();
      const question = String(body.question || "").trim();

      if (!question) return json({ error: "પ્રશ્ન લખો." }, 400);

      const ai = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-6.3-astra",
          instructions: "તમે Gujarat Teacher AI છો. હંમેશાં સરળ અને સ્પષ્ટ ગુજરાતીમાં જવાબ આપો. TET-1, TET-2, TAT-1, TAT-2 અને શિક્ષણ સંબંધિત પ્રશ્નોમાં મદદ કરો.",
          input: question,
          max_output_tokens: 1200
        })
      });

      const data = await ai.json();

      if (!ai.ok) {
        return json({ error: data.error?.message || "AI API error" }, ai.status);
      }

      const reply = (data.output || [])
        .filter(x => x.type === "message")
        .flatMap(x => x.content || [])
        .filter(x => x.type === "output_text")
        .map(x => x.text)
        .join("\n");

      return json({ reply: reply || "જવાબ મળ્યો નથી." });

    } catch (error) {
      return json({ error: error.message }, 500);
    }
  }
};
