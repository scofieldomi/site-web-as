'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/shared/AnimatedCounter'

const AfricaMap = dynamic(() => import('./AfricaMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center" style={{ background: '#050505' }}>
      <div
        className="w-8 h-8 rounded-full border border-t-transparent animate-spin"
        style={{ borderColor: 'rgba(249,115,22,0.3)', borderTopColor: '#F97316' }}
      />
    </div>
  ),
})

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0 },
}

export default function HeroSection() {
  return (
    <section
      className="section-full"
      style={{ background: '#000', display: 'flex', flexDirection: 'column' }}
    >
      {/* Photo étudiants — overlay transparent en fond */}
      <Image
        src="/photos_etudiants.png"
        alt=""
        fill
        priority
        className="object-cover pointer-events-none select-none"
        style={{ opacity: 0.18, mixBlendMode: 'luminosity', zIndex: 0 }}
      />

      {/* Desktop: deux colonnes — Mobile: carte puis texte */}
      <div
        className="flex-1 flex flex-col lg:flex-row"
        style={{ minHeight: '100svh', position: 'relative', zIndex: 1 }}
      >
        {/* ─── Colonne gauche — Texte ─── */}
        <div
          className="flex flex-col justify-end lg:justify-center px-8 md:px-14 pb-12 lg:pb-0 pt-28 lg:pt-0 order-2 lg:order-1"
          style={{ flex: '0 0 42%', zIndex: 2 }}
        >
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="label mb-6"
            style={{ letterSpacing: '0.2em', color: 'rgba(240,240,250,0.4)' }}
          >
            African Skills
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="heading mb-6"
            style={{
              fontSize: 'clamp(2.6rem, 5vw, 5rem)',
              lineHeight: '0.95',
              color: 'rgba(240,240,250,1)',
            }}
          >
            Former
            <br />
            l&apos;Afrique aux
            <br />
            <span style={{ color: '#F97316' }}>compétences</span>
            <br />
            <span style={{ color: '#F97316' }}>numériques</span>
          </motion.h1>

          {/* Counter */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
            className="flex items-baseline gap-3 mb-10"
            style={{ borderTop: '1px solid rgba(240,240,250,0.08)', paddingTop: '1.5rem' }}
          >
            <span
              className="heading"
              style={{ fontSize: '2.2rem', color: '#F97316', letterSpacing: '0.01em' }}
            >
              <AnimatedCounter end={12847} suffix="+" />
            </span>
            <span
              className="label"
              style={{ color: 'rgba(240,240,250,0.4)', letterSpacing: '0.12em' }}
            >
              personnes formées
            </span>
          </motion.div>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.44 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link href="/soumettre" className="btn btn-solid">
              Soumettre une formation
            </Link>
            <Link href="#formations" className="btn">
              Voir les formations
            </Link>
          </motion.div>
        </div>

        {/* ─── Colonne droite — Carte ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative order-1 lg:order-2"
          style={{
            flex: '1',
            minHeight: '55vw',
            maxHeight: '100svh',
          }}
        >
          {/* Subtle gradient on the left edge to blend with text column */}
          <div
            className="absolute inset-y-0 left-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #000, transparent)' }}
          />

          {/* Map */}
          <div className="absolute inset-0">
            <AfricaMap mode="hero" />
          </div>

          {/* Legend — bottom right */}
          <div
            className="absolute bottom-6 right-6 z-10 flex flex-col gap-2.5"
            style={{ pointerEvents: 'none' }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 flex-shrink-0"
                style={{ background: 'rgba(249,115,22,0.22)', border: '1px solid rgba(249,115,22,0.6)' }}
              />
              <span className="label" style={{ color: 'rgba(240,240,250,0.35)', fontSize: '0.58rem' }}>
                Pays actifs
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ background: '#F97316', boxShadow: '0 0 6px rgba(249,115,22,0.8)' }}
              />
              <span className="label" style={{ color: 'rgba(240,240,250,0.35)', fontSize: '0.58rem' }}>
                Centre de formation
              </span>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ opacity: [0.6, 0.15, 0.6] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center"
        style={{ zIndex: 3 }}
      >
        <div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(240,240,250,0.3))' }}
        />
      </motion.div>
    </section>
  )
}
