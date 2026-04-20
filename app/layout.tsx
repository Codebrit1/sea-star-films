import type { Metadata } from "next";
import { Inter, DM_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script"; // Import the Script component
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/Chatbot/Chatbot";
import SmoothScroll from "./_SmoothScroll";
import ScrollToTop from "@/components/common/ScrollToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

export const metadata: Metadata = {
  title: "Sea Star Productions | Micro Drama Production Company UK | Vertical Drama Studio",
  description:
    "Sea Star Productions is a leading micro drama production company in the UK specialising in vertical drama production, short drama content, branded microdramas, and mobile-first storytelling.",
  verification: {
    google: "ooL16cze6QlozF0d0asODl5gR2rPTvQLZ7mqjlcyWyc",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dm.variable} ${grotesk.variable}`}
    >
      <head>
        {/* Google Tag Manager - Strategy 'afterInteractive' is recommended for GTM */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5R4JNPGB');
          `}
        </Script>
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5R4JNPGB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <ScrollToTop />
        <Header />

        <SmoothScroll>
          <Chatbot />
          {children}
        </SmoothScroll>

        <Footer />
      </body>
    </html>
  );
}
