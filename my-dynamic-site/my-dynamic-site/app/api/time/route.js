export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(
    { now: new Date().toISOString() },
    { headers: { "cache-control": "no-store" } }
  );
}