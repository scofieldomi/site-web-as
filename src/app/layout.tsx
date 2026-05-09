import type { Metadata } from 'next'
import { Barlow_Condensed, Barlow } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ToastProvider from '@/components/shared/ToastProvider'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-heading',
})

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'African Skills — Formation Tech en Afrique',
  description:
    'African Skills forme la prochaine génération de talents numériques en Afrique. Initiation numérique, IA, marketing digital, développement web et cybersécurité.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${barlowCondensed.variable} ${barlow.variable}`}>
      <body className="bg-black text-white font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  )
}
