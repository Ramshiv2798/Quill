export function GET() {
  return Response.json({
    ai: Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN),
    model: process.env.TUTOR_MODEL || "anthropic/claude-sonnet-5.5",
  });
}
