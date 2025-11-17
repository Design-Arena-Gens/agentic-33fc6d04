import "./globals.css";

export const metadata = {
  title: "Agentic Landing",
  description: "Simple landing page deployed via Vercel."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
