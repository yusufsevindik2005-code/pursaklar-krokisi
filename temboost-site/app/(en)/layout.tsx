import type { Viewport } from "next";
import "../globals.css";
import { inter } from "@/lib/font";
import { buildMetadata } from "@/lib/meta";

export const metadata = buildMetadata("en");

export const viewport: Viewport = {
  themeColor: "#07090f",
  colorScheme: "dark",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
