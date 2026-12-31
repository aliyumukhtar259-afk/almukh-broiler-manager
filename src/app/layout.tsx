import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Almukh Broiler Manager", description: "Cloud-based broiler farm management for growing poultry businesses." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
