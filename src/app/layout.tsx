import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/presets";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B2D5B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  verification: { google: "bjPVLCTevDwpQe40NiccJS52nr90K0MnDphz7dqDZxY" },
  title: {
    default: "FormMitra - Sarkari Form Photo, Signature & PDF Tools (Free)",
    template: "%s | FormMitra",
  },
  description:
    "SSC, RRB NTPC, UPSC, Bank aur Police form ke liye Photo Resizer (20-50 KB), Signature Resizer, PDF Compressor aur Age Calculator. Bina login, 100% free & safe.",
  keywords: [
    "sarkari form photo resizer",
    "rrb ntpc photo size",
    "ssc photo resize 20 kb",
    "signature resizer hindi",
    "pdf compressor 200 kb",
    "photo with name and date",
    "sarkari exam age calculator",
  ],
  openGraph: {
    type: "website",
    locale: "hi_IN",
    siteName: "FormMitra",
    title: "FormMitra - Sarkari Form ke liye Free Photo, Signature & PDF Tools",
    description:
      "Exam chunein aur 30 second me sahi size aur KB me photo, signature ya PDF download karein. Aapki photo aapke phone me hi rehti hai.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="hi" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-slate-900 text-base leading-relaxed">
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
