import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "letters.postbox",
  description: "A quiet, anonymous space for small shifts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#faf9f6]">
        {children}
      </body>
    </html>
  );
}
