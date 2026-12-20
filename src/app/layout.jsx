import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppChatButton from "@/components/common/WhatsAppChatButton";
import { SITE } from "@/constants/siteConfig";
import { buildRootGraphSchema } from "@/lib/schema";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  verification: {
    google: [
      "Lv1BzMN_Ktu7DSy-TPTVT3z-L2y_Djk-wa5sR90j66w",
      "HV6dZ1J6HwZo9E0tyK1J3pvxgGZpccy6VfYjamUIgkc",
    ],
  },
  title: {
    default: `${SITE.name} | Luxury Modular Kitchens & Furniture`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Kohinoor Modular Kitchen designs premium modular kitchens and custom furniture for modern homes across Delhi NCR.",
  keywords: [
    "modular kitchen Delhi NCR",
    "custom wardrobes Delhi NCR",
    "luxury beds Delhi NCR",
    "modular sofa design",
    "TV panel design Delhi NCR",
    "dining furniture Delhi NCR",
  ],
  applicationName: SITE.name,
  generator: "Next.js",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: SITE.name,
    description:
      "Kohinoor Modular Kitchen designs premium modular kitchens and custom furniture for modern homes across Delhi NCR.",
    siteName: SITE.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Modular Kitchens & Custom Furniture in Delhi NCR`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description:
      "Kohinoor Modular Kitchen designs premium modular kitchens and custom furniture for modern homes across Delhi NCR.",
    images: [`${SITE.url}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={playfairDisplay.className} data-scroll-behavior="smooth">
      <head>
        <meta name="theme-color" content="#f7f5f0" />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MLB2MZHH');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3DFZ1K222N"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3DFZ1K222N');
          `}
        </Script>
      </head>
      <body suppressHydrationWarning className={dmSans.className}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MLB2MZHH"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppChatButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildRootGraphSchema()),
          }}
        />
      </body>
    </html>
  );
}
