import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Asa Maia | Luxury Wellness Retreat in Uluwatu, Bali",
  description:
    "A boutique wellness resort in Uluwatu, Bali: ten restored Javanese gladaks, contrast therapy, breathwork, yoga, spa and conscious cuisine.",
  openGraph: {
    title: "The Asa Maia | Luxury Wellness Retreat in Uluwatu, Bali",
    description: "Reconnect, recharge and rebalance in a peaceful, private enclave in Uluwatu.",
    images: ["/img/hero-poster-1280.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f1efea",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
