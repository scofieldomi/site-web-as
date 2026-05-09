'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import type { MapMarker, CityFormationRecord } from '@/types'

interface Props {
  marker: MapMarker
  formations: CityFormationRecord[]
}

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

const categoryColors: Record<string, string> = {
  'Numérique':             '#3B82F6',
  'Marketing':             '#EC4899',
  'Intelligence Artificielle': '#8B5CF6',
  'Développement':         '#F97316',
  'Sécurité':              '#EF4444',
}

export default function CityDetail({ marker, formations }: Props) {
  const gridRef  = useRef(null)
  const gridIn   = useInView(gridRef, { once: true, margin: '-40px' })
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null)

  return (
    <div style={{ background: '#000', minHeight: '100svh' }}>

      {/* ═══ HERO ═══ */}
      <section
        className="relative flex flex-col justify-end section-pad"
        style={{ background: '#000', minHeight: '60svh', overflow: 'hidden' }}
      >
        {/* Glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 60% 30%, rgba(249,115,22,0.07) 0%, transparent 60%)',
        }} />
        {/* Numéro déco */}
        <div className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none select-none" style={{ opacity: 0.03 }}>
          <span className="heading" style={{ fontSize: '30vw', lineHeight: 1, color: '#fff' }}>BF</span>
        </div>

        <div className="section-inner relative z-10">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="flex items-center gap-3 mb-10">
            <Link href="/" className="label" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.6rem', letterSpacing: '0.1em' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.7)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.3)' }}
            >
              Accueil
            </Link>
            <span style={{ color: 'rgba(240,240,250,0.15)' }}>—</span>
            <span className="label" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.6rem', letterSpacing: '0.1em' }}>Carte</span>
            <span style={{ color: 'rgba(240,240,250,0.15)' }}>—</span>
            <span className="label" style={{ color: '#F97316', fontSize: '0.6rem' }}>{marker.name}</span>
          </motion.div>

          {/* Titre */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22,1,0.36,1], delay: 0.1 }}
            className="heading mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', color: '#fff', lineHeight: 0.92 }}
          >
            {marker.name}
          </motion.h1>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-10"
            style={{ borderTop: '1px solid rgba(240,240,250,0.08)', paddingTop: '2rem' }}
          >
            {[
              { value: String(marker.count),                         label: 'Formations réalisées' },
              { value: marker.trained.toLocaleString('fr-FR') + '+', label: 'Personnes formées' },
              { value: String(formations.length),                    label: 'Sessions documentées' },
            ].map((s) => (
              <div key={s.label}>
                <p className="heading mb-1" style={{ fontSize: '2rem', color: '#F97316', letterSpacing: '0.01em' }}>{s.value}</p>
                <p className="label" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.6rem' }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.22,1,0.36,1] }}
          style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(249,115,22,0.4), transparent)', transformOrigin: 'left', marginTop: '4rem' }}
        />
      </section>

      {/* ═══ GRILLE DES FORMATIONS ═══ */}
      <section ref={gridRef} className="section-pad" style={{ background: '#000' }}>
        <div className="section-inner">
          <motion.p variants={fadeUp} initial="hidden" animate={gridIn ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-5" style={{ color: 'rgba(240,240,250,0.3)' }}>
            Formations réalisées
          </motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={gridIn ? 'show' : 'hidden'} transition={{ duration: 0.7, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading mb-16" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff' }}>
            {formations.length} sessions à {marker.name}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0" style={{ border: '1px solid rgba(240,240,250,0.07)' }}>
            {formations.map((f, i) => (
              <motion.article
                key={f.id}
                variants={fadeUp}
                initial="hidden"
                animate={gridIn ? 'show' : 'hidden'}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col"
                style={{
                  borderRight:  (i % 3 !== 2) ? '1px solid rgba(240,240,250,0.07)' : 'none',
                  borderBottom: '1px solid rgba(240,240,250,0.07)',
                }}
              >
                {/* Photos */}
                <div
                  className="relative overflow-hidden cursor-pointer"
                  style={{ height: 200, background: '#0d0d0d' }}
                  onClick={() => setLightbox({ images: f.images, index: 0 })}
                >
                  <Image
                    src={f.images[0]}
                    alt={f.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ opacity: 0.85 }}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />

                  {/* Badge catégorie */}
                  <div className="absolute top-3 left-3">
                    <span className="label" style={{
                      background: 'rgba(0,0,0,0.7)',
                      border: `1px solid ${categoryColors[f.category] ?? '#F97316'}30`,
                      color: categoryColors[f.category] ?? '#F97316',
                      fontSize: '0.55rem', padding: '3px 8px',
                      backdropFilter: 'blur(4px)',
                    }}>
                      {f.category}
                    </span>
                  </div>

                  {/* Nb de photos */}
                  {f.images.length > 1 && (
                    <div className="absolute bottom-3 right-3">
                      <span className="label" style={{ color: 'rgba(240,240,250,0.6)', fontSize: '0.55rem', background: 'rgba(0,0,0,0.6)', padding: '2px 7px', backdropFilter: 'blur(4px)' }}>
                        +{f.images.length - 1} photo{f.images.length > 2 ? 's' : ''}
                      </span>
                    </div>
                  )}
                </div>

                {/* Contenu */}
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="heading mb-3" style={{ fontSize: '1.1rem', color: 'rgba(240,240,250,0.88)', letterSpacing: '0.04em' }}>
                    {f.title}
                  </h3>
                  <p style={{ color: 'rgba(240,240,250,0.4)', fontFamily: 'var(--font-body)', fontSize: '0.82rem', lineHeight: 1.7, marginBottom: '1.25rem', flex: 1 }}>
                    {f.description}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-col gap-2" style={{ borderTop: '1px solid rgba(240,240,250,0.07)', paddingTop: '1rem' }}>
                    {[
                      { label: 'Date',           value: formatDate(f.date) },
                      { label: 'Durée',          value: f.duration },
                      { label: 'Participants',   value: `${f.participants} personnes` },
                      { label: 'Point focal',    value: f.focalPoint },
                    ].map((m) => (
                      <div key={m.label} className="flex items-baseline justify-between gap-4">
                        <span className="label" style={{ color: 'rgba(240,240,250,0.2)', fontSize: '0.55rem', flexShrink: 0 }}>{m.label}</span>
                        <span style={{ color: 'rgba(240,240,250,0.6)', fontFamily: 'var(--font-body)', fontSize: '0.75rem', textAlign: 'right' }}>{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="section-pad" style={{ background: '#050505', borderTop: '1px solid rgba(240,240,250,0.06)' }}>
        <div className="section-inner">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <p className="label mb-3" style={{ color: 'rgba(240,240,250,0.25)' }}>Rejoindre l&apos;initiative</p>
              <h2 className="heading" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: '#fff', lineHeight: 1.0 }}>
                Organiser une formation<br />
                <span style={{ color: '#F97316' }}>à {marker.name}</span>
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link href="/soumettre" className="btn btn-solid" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                Soumettre une formation →
              </Link>
              <Link href="/formations" className="btn" style={{ fontSize: '0.78rem' }}>
                Voir le catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LIGHTBOX ═══ */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative" style={{ aspectRatio: '16/9' }}>
              <Image src={lightbox.images[lightbox.index]} alt="" fill className="object-cover" />
            </div>
            {/* Nav */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={() => setLightbox((p) => p ? { ...p, index: Math.max(0, p.index - 1) } : null)}
                disabled={lightbox.index === 0}
                className="btn py-2 px-4 disabled:opacity-20" style={{ fontSize: '0.75rem' }}
              >← Précédente</button>
              <span className="label" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.6rem' }}>
                {lightbox.index + 1} / {lightbox.images.length}
              </span>
              <button
                onClick={() => setLightbox((p) => p ? { ...p, index: Math.min(p.images.length - 1, p.index + 1) } : null)}
                disabled={lightbox.index === lightbox.images.length - 1}
                className="btn py-2 px-4 disabled:opacity-20" style={{ fontSize: '0.75rem' }}
              >Suivante →</button>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 label"
              style={{ color: 'rgba(240,240,250,0.4)', fontSize: '1.2rem', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(240,240,250,0.1)', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >✕</button>
          </div>
        </div>
      )}
    </div>
  )
}
