export const dynamic = "force-dynamic"; // always render fresh on server

export default async function Home() {
  // Simulate dynamic server data (e.g., reading env var on the server)
  const message = process.env.WELCOME_MESSAGE ?? "Hello from the server!";
  let timeJson = { now: new Date().toISOString() };
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/api/time`,
      { cache: "no-store" }
    );
    if (res.ok) {
      timeJson = await res.json();
    }
  } catch (err) {
    // ignore fetch errors and use fallback
  }

  return (
    <>
      <section className="card">
        <h2>Dynamic Home</h2>
        <p>
          <strong>Server env:</strong> {message}
        </p>
        <p>
          <strong>Server time (API):</strong> {timeJson.now}
        </p>
        <p>
          This page is rendered on the server. Try redeploying and see values
          update.
        </p>
      </section>

      <section className="card">
        <h3>What’s here?</h3>
        <ul>
          <li>
            <code>/hello/[name]</code> — dynamic route (SSR)
          </li>
          <li>
            <code>/api/time</code> — serverless API returning JSON
          </li>
          <li>
            <code>/contact</code> — client page posting to <code>/api/echo</code>
          </li>
        </ul>
      </section>
    </>
  );
}