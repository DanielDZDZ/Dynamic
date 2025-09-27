export const metadata = {
  title: "My Dynamic Site",
  description: "Free dynamic pages on Vercel",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="wrap">
          <header className="header">
            <h1>My Dynamic Site</h1>
            <nav>
              <a href="/">Home</a>
              <a href="/hello/World">Dynamic Hello</a>
              <a href="/contact">Contact (API demo)</a>
            </nav>
          </header>
          {children}
          <footer className="footer">
            Deployed free on Vercel • Next.js App Router
          </footer>
        </main>
      </body>
    </html>
  );
}