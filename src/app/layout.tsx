import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zenith Sanctuary | Luxury Wellness Retreat & Spa",
  description:
    "Escape to Zenith Sanctuary, an award-winning luxury wellness retreat offering holistic treatments, meditation programs, and transformative experiences in serene natural surroundings.",
  keywords:
    "luxury wellness retreat, spa resort, meditation retreat, holistic wellness, luxury spa, wellness programs, mindfulness retreat, luxury accommodation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-stone-800 antialiased">{children}</body>
    </html>
  );
}
