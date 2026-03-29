import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: 'MAIA — Marketing AI Agency',
  description:
    'El growth del futuro ya tiene nombre. Se llama MAIA. Hemos creado un sistema donde expertos y agentes IA especializados trabajan juntos en tu negocio.',
  metadataBase: new URL('https://aibymaia.com'),
  openGraph: {
    title: 'MAIA — Marketing AI Agency',
    description:
      'Expertos de growth + agentes IA trabajando juntos en tu negocio. Capacidad ∞.',
    url: 'https://aibymaia.com',
    siteName: 'MAIA',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAIA — Marketing AI Agency',
    description: 'Expertos de growth + agentes IA. Capacidad ∞.',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Calendly CSS */}
        <link
          href="https://assets.calendly.com/assets/external/widget.css"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        {/* Calendly JS */}
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  )
}
