import { Geist, Geist_Mono, Lora } from "next/font/google";
import { StackProvider, StackTheme } from "@stackframe/stack";
import { stackServerApp } from "../stack";
import "./globals.css";
import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "VocalVista : AI Voice Coach",
  description: "An intelligent voice coaching platform built with Next.js, Convex, and modern Web APIs.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} antialiased overflow-x-hidden`}
      ><StackProvider app={stackServerApp}><StackTheme>
        <Provider>
          {children}
          <Toaster />
        </Provider>
      </StackTheme></StackProvider></body>
    </html>
  );
}
