import type React from "react"
import type { Metadata } from "next"
import { Inter, Orbitron } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
})

export const metadata: Metadata = {
  title: "Tallus - Automação Inteligente com IA | WhatsApp & Instagram",
  description:
    "Transforme conversas em conversões com automação inteligente 24/7. Não perca mais nenhum lead com IA para Instagram e WhatsApp.",
  keywords: "automação, inteligência artificial, chatbot, WhatsApp, Instagram, IA, leads, conversão",
  openGraph: {
    title: "Tallus - Automação Inteligente com IA",
    description: "Transforme conversas em conversões com automação inteligente 24/7",
    type: "website",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <body className={`${inter.variable} ${orbitron.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
