import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Website Carbon Footprint Tracker",
  description: "Monitor your website's environmental impact. Track CO2 emissions from page loads and get actionable optimization recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2bfbdbde-0520-4c52-95ed-501057cfa73b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
