import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navber from "@/components/shared/Navber";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PawHaven",
  description: "PawHaven is a pet adoption platform that connects loving homes with pets in need. Our mission is to make pet adoption easy, accessible, and enjoyable for everyone. Join us in finding forever homes for our furry friends.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#123B2B] text-white antialiased selection:bg-[#F4A261] selection:text-[#123B2B]">
        <Navber></Navber>
        {children}
        <Footer></Footer>
        </body>
    </html>
  );
}
