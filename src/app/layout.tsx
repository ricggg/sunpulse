import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SunPulse Energy | Independent Power Producer",
  description:
    "SunPulse is a leading U.S.-based independent power producer developing, building, and operating large-scale wind, solar, storage, and hydrogen energy projects across North America and beyond.",
  keywords:
    "SunPulse, renewable energy, wind energy, solar energy, energy storage, clean hydrogen, power generation, independent power producer",
  openGraph: {
    title: "SunPulse Energy | Independent Power Producer",
    description:
      "Developing the next generation of clean energy infrastructure across North America, Europe, and Asia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}