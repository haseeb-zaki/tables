import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learn Multiplication Tables - For Kids",
  description: "A fun and interactive way for kids to learn multiplication tables",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}

