import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Github Cards",
  description: "Simple github stats card generator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-w-[400px]">{children}</body>
    </html>
  );
}
