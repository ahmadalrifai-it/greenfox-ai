import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenFox AI | Bäckerei-Prognose",
  description:
    "Ein moderner KI-Prototyp für Bäckereien: Nachfrageprognose, weniger Ausschuss und Restverkauf – alles in Echtzeit.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('greenfox-theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (theme === 'dark' || (!theme && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
