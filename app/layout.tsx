import type { Metadata, Viewport } from "next";
import { Inter_Tight, DM_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { FloatingHelp } from "@/components/safety/FloatingHelp";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { Analytics } from "@/components/analytics/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SITE, EDITEUR } from "@/config/site";

const DESCRIPTION =
  "Plateforme libre d'outils d'auto-observation et de soutien au rétablissement. " +
  "Aucun compte, aucune donnée envoyée : tout reste dans ton navigateur, le temps de la session.";

// Capte l'event d'installation au plus tôt (avant l'hydratation React) pour
// que le bandeau d'installation puisse l'utiliser même s'il se déclenche tôt.
const BIP_CAPTURE =
  "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();" +
  "window.__deferredBip=e;window.dispatchEvent(new Event('bip-ready'));});";

// Typographie « Lagune » : Inter Tight (titres + corps) + DM Mono (eyebrows / méta).
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Boîte à outils`,
    template: `%s — ${SITE.name}`,
  },
  description: DESCRIPTION,
  applicationName: `${SITE.name} — Boîte à outils`,
  authors: [{ name: EDITEUR.brand, url: SITE.url }],
  creator: EDITEUR.brand,
  publisher: EDITEUR.legalName,
  category: "health",
  keywords: [
    "santé mentale",
    "rétablissement",
    "auto-observation",
    "outils psychosociaux",
    "pair-aidance",
    "anxiété",
    "bien-être",
    "TCC",
    "gratuit",
    "sans compte",
  ],
  alternates: { canonical: "/" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: SITE.name },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Boîte à outils`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Boîte à outils`,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // étend sous l'encoche → safe-area exploitable
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F5F1" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1E20" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${interTight.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased min-h-screen transition-colors duration-300">
        <script dangerouslySetInnerHTML={{ __html: BIP_CAPTURE }} />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-foreground focus:px-3 focus:py-2 focus:font-medium focus:text-background"
        >
          Aller au contenu
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollToTop />
          {/* Desktop : Sidebar. Mobile : fine barre haute + BottomNav (seule nav). */}
          <Sidebar />
          <div className="lg:ml-20">
            <div className="lg:hidden">
              <MobileTopBar />
              <InstallBanner />
            </div>
            {/* Marge basse mobile pour ne pas masquer le contenu sous la BottomNav. */}
            <div className="pb-24 lg:pb-0">
              {children}
              <Footer />
            </div>
          </div>
          <BottomNav />
          <FloatingHelp />
          <ServiceWorkerRegister />
          {/* Mesure d'audience : chargée uniquement après consentement (bandeau RGPD). */}
          <Analytics />
          {/* Vercel Web Analytics */}
          <VercelAnalytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
