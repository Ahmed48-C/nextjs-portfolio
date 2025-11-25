import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Toaster } from "react-hot-toast"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ahmed Makie - Digital Artist & Developer",
  description: "Interactive portfolio showcasing cutting-edge web experiences and digital art installations.",
  keywords: ["portfolio", "web developer", "digital artist", "interactive design", "react"],
  authors: [{ name: "Ahmed Makie" }],
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#1e293b", // slate-800
              color: "#f8fafc", // slate-50
              border: "1px solid #334155", // slate-700
              borderRadius: "0.75rem", // rounded-xl
              padding: "1rem", // p-4
            },
            success: {
              iconTheme: {
                primary: "#fbbf24", // yellow-400
                secondary: "#1e293b", // slate-800
              },
            },
            error: {
              iconTheme: {
                primary: "#f87171", // red-400
                secondary: "#1e293b", // slate-800
              },
            },
            loading: {
              iconTheme: {
                primary: "#fbbf24", // yellow-400
                secondary: "#1e293b", // slate-800
              },
            },
          }}
        />
        </body>
    </html>
  )
}
