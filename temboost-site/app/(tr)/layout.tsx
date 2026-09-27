import type { Viewport } from "next";
import "../globals.css";
import { inter } from "@/lib/font";
import { buildMetadata } from "@/lib/meta";

export const metadata = buildMetadata("tr");

export const viewport: Viewport = {
  themeColor: "#07090f",
  colorScheme: "dark",
};

export default function TurkishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
