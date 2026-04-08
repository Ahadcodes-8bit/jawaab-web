import type { Metadata } from "next";
import "./globals.css";

// This is what controls the Google Tab title and description
export const metadata: Metadata = {
  title: "Jawaab",
  description: "Agentic Workflows • Karachi Studio",
  icons: {
    icon: "/favicon.ico", // Make sure to add a favicon in your /public folder!
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}