import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paper Archive",
  description: "A scrapbook-style portfolio archive",
  openGraph: {
    title: "Paper Archive",
    description: "A scrapbook-style portfolio archive",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
