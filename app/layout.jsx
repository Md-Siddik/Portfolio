import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata = {
  title: "Md Abu Siddik — MERN Stack Developer",
  description:
    "Portfolio of Md Abu Siddik (Siddik) — MERN stack developer, data engineer intern at BisViews, freelance MERN tutor on Preply, and former HR professional.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
