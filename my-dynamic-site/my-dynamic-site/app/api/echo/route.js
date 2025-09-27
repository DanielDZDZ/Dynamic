export const dynamic = "force-dynamic";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (err) {
    body = {};
  }
  const text = String(body.text ?? "").slice(0, 500);
  return Response.json({
    ok: true,
    received: text,
    length: text.length,
    upper: text.toUpperCase(),
    at: new Date().toISOString(),
  });
}