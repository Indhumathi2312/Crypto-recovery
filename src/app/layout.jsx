import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Crypto Recovery Specialists | Recover Stolen & Hacked Digital Assets",
  description: "Recover stolen cryptocurrency, hacked wallets, investment scam losses, and blockchain fraud with professional, trusted recovery specialists. 24/7 Expert Support, Secure & Confidential.",
  keywords: "crypto recovery, recover stolen bitcoin, hacked wallet help, cryptocurrency scam recovery, blockchain analysis, DeFi recovery specialists",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSerifDisplay.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-light text-text font-sans antialiased selection:bg-primary selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
