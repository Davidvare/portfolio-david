import type { Metadata, Viewport } from "next";
import { Instrument_Serif, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = IBM_Plex_Sans({
  variable: "--font-sans-family",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-family",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davidvarela.dev"),
  title: {
    default: "David Varela — Analista en Ciberseguridad",
    template: "%s · David Varela",
  },
  description:
    "Futuro Analista en Ciberseguridad en formación. Certificación Google Cybersecurity Professional. Liderazgo, automatización y defensa digital desde Argentina.",
  keywords: [
    "ciberseguridad",
    "cybersecurity analyst",
    "david varela",
    "analista",
    "argentina",
    "python",
    "google cybersecurity",
    "portafolio",
  ],
  authors: [{ name: "David Elias Varela" }],
  creator: "David Elias Varela",
  openGraph: {
    title: "David Varela — Analista en Ciberseguridad",
    description:
      "Futuro Analista en Ciberseguridad en formación. Certificación Google. Argentina.",
    url: "/",
    siteName: "David Varela",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Varela — Analista en Ciberseguridad",
    description:
      "Futuro Analista en Ciberseguridad en formación. Certificación Google. Argentina.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f3efe4" },
  ],
};

const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
