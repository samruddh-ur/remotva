import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remotva — Your remote-career concierge",
  description:
    "AI job matching, resume optimization, cover letters, salary insight and true-remote eligibility. Only the roles that actually fit you.",
  keywords: [
    "remote jobs",
    "remote work",
    "AI job matching",
    "resume optimization",
    "remote career",
  ],
  openGraph: {
    title: "Remotva — Your remote-career concierge",
    description:
      "AI job matching, resume optimization, salary insight and true-remote eligibility.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf5ef" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1813" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Avoid a flash of the wrong theme before hydration.
const themeInit = `(function(){try{var t=localStorage.getItem('remotva-theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=t?t==='dark':m;document.documentElement.setAttribute('data-theme',d?'dark':'light');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="brand-ground min-h-screen">
        <Script id="remotva-theme" strategy="beforeInteractive">
          {themeInit}
        </Script>
        {children}
      </body>
    </html>
  );
}
