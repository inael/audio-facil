import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: { default: 'Audio Facil - Ferramentas de Audio Online Gratis | Sem Cadastro', template: '%s - Audio Facil' },
  description: 'Ferramentas de audio online e gratuitas: cortar, converter, criar toque, ajustar volume, juntar audios e gravar voz. Sem cadastro, funciona no navegador.',
  keywords: ['audio online', 'cortar audio online gratis', 'converter audio', 'criar toque celular', 'gravar voz online', 'juntar audios', 'ajustar volume', 'editor audio online gratis sem cadastro'],
  authors: [{ name: 'Audio Facil' }],
  metadataBase: new URL('https://audio.itbooster.com.br'),
  alternates: { canonical: '/', languages: { 'pt-BR': '/' } },
  openGraph: { type: 'website', locale: 'pt_BR', url: 'https://audio.itbooster.com.br', siteName: 'Audio Facil', title: 'Audio Facil - Ferramentas de Audio Online Gratis', description: 'Cortar, converter, gravar e editar audio direto no navegador. Gratis e sem cadastro.', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'google-adsense-account': 'ca-pub-6549371812887411' },
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Audio Facil', url: 'https://audio.itbooster.com.br', logo: 'https://audio.itbooster.com.br/logo.png' }
  return (
    <html lang="pt-BR">
      <head>
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <link rel="alternate" hrefLang="pt-BR" href="https://audio.itbooster.com.br" />
      </head>
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
