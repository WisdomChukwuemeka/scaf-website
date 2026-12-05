import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { HeartIcon, PhoneIcon } from "./components/icons";
import Link from "next/link";

// Fonts: Fraunces for headings, Plus Jakarta Sans for body text.
// Both load from Google Fonts; the site still works if they fail to load.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://scaf-website.vercel.app"),
  title: {
    default: "SCAF | Save Children and Adult Foundation",
    template: "%s | SCAF",
  },
  description:
    "SCAF is committed to transforming, protecting and obtaining justice for children and adults trafficked world wide.",
  keywords: [
    "SCAF",
    "Save Children and Adult Foundation",
    "human trafficking",
    "stop human trafficking Nigeria",
    "help trafficking victims",
    "child protection Nigeria",
    "anti trafficking NGO",
  ],
  openGraph: {
    title: "SCAF | Save Children and Adult Foundation",
    description:
      "SCAF is committed to transforming, protecting and obtaining justice for children and adults trafficked world wide.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#330066",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${fraunces.variable} font-sans`}>
        {/* Skip link for keyboard users: jumps past the header to the page content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-scaf-pink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <div className="h-14 sm:hidden" aria-hidden="true" />
        {/* Sticky Get Help and Donate bar: phones only, always visible at the bottom */}
        <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white shadow-[0_-4px_16px_rgba(51,0,102,0.12)] sm:hidden">
          <Link
            href="/get-help"
            className="flex items-center justify-center gap-2 bg-scaf px-4 py-3.5 text-sm font-bold text-white"
          >
            <PhoneIcon className="h-5 w-5" />
            Get Help
          </Link>
          <Link
            href="/donate"
            className="flex items-center justify-center gap-2 bg-scaf-pink px-4 py-3.5 text-sm font-bold text-white"
          >
            <HeartIcon className="h-5 w-5" />
            Donate
          </Link>
        </div>
      </body>
    </html>
  );
}
