"use client";

import { useState } from "react";

export default function Contact() {
  const [text, setText] = useState("");
  const [resp, setResp] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResp(null);
    try {
      const r = await fetch("/api/echo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await r.json();
      setResp(data);
    } catch (err) {
      setResp({ ok: false, error: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <h2>Contact (API demo)</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Your message:
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something…"
            style={{
              width: "100%",
              marginTop: 8,
              padding: 8,
              borderRadius: 8,
              border: "1px solid #233142",
              background: "#0f1621",
              color: "#e6eef8",
            }}
          />
        </label>
        <div style={{ marginTop: 12 }}>
          <button disabled={!text || loading} type="submit">
            Send
          </button>
        </div>
      </form>

      {loading && (
        <p style={{ marginTop: 12, color: "#a3b1c2" }}>Sending…</p>
      )}
      {resp && (
        <pre
          className="card"
          style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
        >
{JSON.stringify(resp, null, 2)}
        </pre>
      )}
    </section>
  );
}