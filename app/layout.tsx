import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "Sahukar Group | All Problem, One Solution",
  description:
    "Sahukar Group delivers end-to-end solutions for homes and businesses in Indore. Experience a trusted ecosystem led by Krishna Sahukar.",
  openGraph: {
    title: "Sahukar Group | All Problem, One Solution",
    description:
      "From home services to corporate solutions, Sahukar Group is your trusted partner across Indore and beyond.",
    url: "https://agentic-c4717746.vercel.app",
    siteName: "Sahukar Group",
    locale: "en_IN",
    type: "website"
  },
  metadataBase: new URL("https://agentic-c4717746.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}
