import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "StyleMatch | Visual product search", description: "Find products with visual similarity search." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
