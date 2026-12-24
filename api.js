
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response("BALVEER AI is ready", {
        headers: corsHeaders
      });
    }

    return Response.json(
      { message: "BALVEER AI backend is ready for setup." },
      { headers: corsHeaders }
    );
  }
};
