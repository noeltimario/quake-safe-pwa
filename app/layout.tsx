import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "QuakeSafe - Offline Earthquake Info & Alerts",
  description:
    "Offline-first earthquake safety information and alerts for Cebu communities. Access safety guides, hazard maps, and emergency contacts without internet.",
  generator: "v0.app",
  manifest: "/manifest.json",
  keywords: ["earthquake", "safety", "PHIVOLCS", "Cebu", "Bogo City", "emergency", "offline", "PWA"],
  authors: [{ name: "Noel Timario" }],
  icons: [
    { rel: "icon", url: "/icon-192.jpg" },
    { rel: "apple-touch-icon", url: "/icon-192.jpg" },
  ],
}

export const viewport: Viewport = {
  themeColor: "#1e1b4b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
