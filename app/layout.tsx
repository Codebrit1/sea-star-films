import type { Metadata } from "next";
import { Inter, DM_Sans, Space_Grotesk } from "next/font/google";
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
  title: "Sea Star Productions | UK Vertical Drama Studio",
  description:
    "Sea Star Productions is a UK-based vertical drama studio creating cinematic short-form series and micro-dramas for modern mobile platforms.",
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
      <body>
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
