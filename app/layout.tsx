import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ecoshop - Turn Your Waste into Cash | Nigeria's Verified Recyclables Marketplace",
  description: "Join Nigeria's first verified marketplace for recyclables. Sell plastic, nylon, cartons, and electronics directly to buyers. Get paid instantly into your Ecoshop Wallet.",
  keywords: ["recyclables", "waste management", "sell plastic", "PET bottles", "eco-friendly", "Nigeria", "recycle for cash"],
  openGraph: {
    title: "Ecoshop - Turn Your Waste into Cash",
    description: "Nigeria's first verified marketplace for recyclables. Sell plastic, nylon, cartons, and electronics directly.",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
