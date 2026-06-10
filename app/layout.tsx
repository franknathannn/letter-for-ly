import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sorry Love, I love you so much :(",
  description: "Lyric sync player — The 1975 & Taylor Swift",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-hidden h-full">{children}</body>
    </html>
  );
}
