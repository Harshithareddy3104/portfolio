import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mittapalli Harshitha | Python Full-Stack & AI/ML Developer",
  description:
    "Interactive 3D portfolio of Mittapalli Harshitha — Python Full-Stack Developer specializing in Django, React, TypeScript, Machine Learning, Deep Learning, and NLP.",
  icons: {
    icon: "/images/harshitha-round.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#04060d] text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
