import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AgriEcom - Semences de Qualité pour l'Afrique",
  description:
    "Découvrez notre sélection de graines certifiées, adaptées au climat africain. Services d'accompagnement agricole personnalisé.",
  keywords: "semences, graines, agriculture, Afrique, farming, conseil agricole",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
