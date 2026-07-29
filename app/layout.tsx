import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Hussain S M | Aspiring Software Engineer", description: "Portfolio of Hussain S M, a final-year B.Tech CSE student building full-stack and AI-powered software.", openGraph: { title: "Hussain S M | Aspiring Software Engineer", description: "Final-year B.Tech CSE student building full-stack and AI-powered software.", type: "website" }, icons: { icon: "/favicon.ico" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
