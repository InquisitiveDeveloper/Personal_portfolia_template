import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Rivera | Full-Stack Developer",
  description: "Personal portfolio showcasing projects and skills",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-gray-950 text-white">{children}</body>
    </html>
  );
}
