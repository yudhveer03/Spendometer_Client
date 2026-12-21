import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { publicEnv } from "@/lib/config/env";
import { getRequiredSiteUrl } from "@/lib/config/site-env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: {
    default: "Spendometer — Finance & Automobile Calculators for India",
    template: "%s | Spendometer",
  },
  description:
    "Free, fast Indian personal finance and automobile calculators for Car & Bike Loan EMI, SIP, FD, RD, EV vs Petrol comparison, and vehicle running costs.",
  openGraph: {
    title: "Spendometer — Finance & Automobile Calculators for India",
    description:
      "Calculate EMIs, SIP returns, EV vs Petrol total ownership costs, and daily running costs in Indian Rupees (₹).",
    url: publicEnv.siteUrl,
    siteName: "Spendometer",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spendometer — Finance & Automobile Calculators for India",
    description:
      "Calculate EMIs, SIP returns, EV vs Petrol total ownership costs, and daily running costs in Indian Rupees (₹).",
  },
  ...(publicEnv.googleSiteVerification
    ? {
        verification: {
          google: publicEnv.googleSiteVerification,
        },
      }
    : {}),
  other: {
    "google-adsense-account": "ca-pub-7477688364125100",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('spendometer-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  getRequiredSiteUrl();
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        {process.env.NODE_ENV === "production" ? (
          <>
            <Script
              id="google-adsense"
              async
              src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7477688364125100"
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
            <Script
              id="google-tag-manager"
              async
              src="https://www.googletagmanager.com/gtm.js?id=GTM-TG5383MH"
              strategy="afterInteractive"
            />
            <Script id="google-tag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
