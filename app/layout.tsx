import "./globals.css";
import { ReactNode } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";

export const metadata = {
  title: "Zuhair Zeshan | Full-Stack Web Developer & AI Engineer",
  description:
    "Zuhair Zeshan is a Full-Stack Web Developer and AI Enthusiast specializing in MERN stack, Next.js, WordPress, and AI-powered web applications.",
  keywords: [
    "Zuhair Zeshan",
    "Web Developer",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js Developer",
    "AI Web Developer",
    "WordPress Developer",
  ],
  openGraph: {
    title: "Zuhair Zeshan | Web Developer & AI Engineer",
    description:
      "Modern portfolio showcasing web development and AI projects.",
    url: "https://your-vercel-url.vercel.app",
    siteName: "Zuhair Zeshan Portfolio",
    images: [
      {
        url: "/images/hero/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zuhair Zeshan Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
