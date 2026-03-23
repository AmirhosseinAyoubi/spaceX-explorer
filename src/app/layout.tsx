import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DARK_CSS, LIGHT_CSS } from "@/lib/theme-vars";
import { Providers } from "@/lib/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SpaceBackground } from "@/components/ui/SpaceBackground";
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
  title: {
    default: "SpaceX Explorer",
    template: "%s | SpaceX Explorer",
  },
  description:
    "Explore SpaceX launches, rockets, and launchpads.",
};

const themeScript = `(function(){try{var t=localStorage.getItem("spacex-theme");if(t&&t!=="system"){var s=document.createElement("style");s.id="theme-override";s.textContent=t==="dark"?${JSON.stringify(DARK_CSS)}:${JSON.stringify(LIGHT_CSS)};document.head.appendChild(s)}}catch(e){}})()`;

// TODO: Register a service worker for offline support — cache favorites data
// and previously viewed launches so the app works without network connectivity.
// TODO: Add global error boundary with a user-friendly fallback UI.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
          >
            Skip to content
          </a>
          <SpaceBackground />
          <Header />
          <main id="main-content" className="flex-1 relative z-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
