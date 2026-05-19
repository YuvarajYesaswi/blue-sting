import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blue Sting | Unleash the Charge",
  description: "The future of energy drinks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
