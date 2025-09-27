export const dynamic = "force-dynamic"; // make this an SSR page

export default function HelloPage({ params, searchParams }) {
  const { name } = params;
  const mood = searchParams?.mood ?? "great";

  return (
    <section className="card">
      <h2>Hello, {decodeURIComponent(name)}!</h2>
      <p>This is a dynamic route rendered on the server.</p>
      <p>
        Query example: mood = <strong>{mood}</strong>
      </p>
      <p>
        Try URLs like <code>/hello/Alex?mood=curious</code>.
      </p>
    </section>
  );
}