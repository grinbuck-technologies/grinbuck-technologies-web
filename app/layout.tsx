import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE_DESCRIPTION, SITE_LEGAL_NAME, SITE_URL } from "@/lib/constants";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans",
  display: "swap",
});

const notoSansMono = Noto_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_LEGAL_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_LEGAL_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_LEGAL_NAME,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_LEGAL_NAME,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

/**
 * Root layout for every route: loads Noto Sans and Noto Sans Mono, sets
 * shared `<html>`/`<body>` metadata, and wraps all page content in
 * SmoothScroll.
 *
 * @param children - The active route's rendered page content.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${notoSans.variable} ${notoSansMono.variable}`}>
      <head>
        {/* Blocking, runs before paint: disables the browser's own scroll
            restoration so a reload always starts at the top. It must run
            this early (a useEffect fires after the browser has already
            restored) and on every load, since scrollRestoration resets per
            navigation. Lenis adopts whatever scroll position exists on
            mount, so without this the restored position sticks. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }",
          }}
        />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
