'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import type { CatalogFormation, Session } from '@/types'
import RegisterModal from './RegisterModal'

interface Props { formation: CatalogFormation }

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function spotsColor(left: number, total: number) {
  const ratio = left / total
  if (left === 0) return 'rgba(239,68,68,0.85)'
  if (ratio <= 0.3) return 'rgba(249,115,22,0.9)'
  return 'rgba(34,197,94,0.85)'
}

export default function FormationDetail({ formation }: Props) {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [showModal, setShowModal] = useState(false)

  const firstAvailable = formation.sessions.find((s) => s.spotsLeft > 0) ?? formation.sessions[0]

  const aboutRef   = useRef(null)
  const progRef    = useRef(null)
  const sessionsRef = useRef(null)

  const aboutIn    = useInView(aboutRef,    { once: true, margin: '-60px' })
  const progIn     = useInView(progRef,     { once: true, margin: '-60px' })
  const sessionsIn = useInView(sessionsRef, { once: true, margin: '-60px' })

  function openModal(session?: Session) {
    setSelectedSession(session ?? firstAvailable)
    setShowModal(true)
  }

  return (
    <>
      {/* ═══════════════════════════════════════
          HERO — Fond noir plein écran
      ═══════════════════════════════════════ */}
      <section
        className="relative flex flex-col justify-end"
        style={{ background: '#000', minHeight: '100svh', paddingTop: '7rem', overflow: 'hidden' }}
      >
        {/* Glow décoratif */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 70% 40%, rgba(249,115,22,0.07) 0%, transparent 55%)',
        }} />

        {/* Numéro géant décoratif */}
        <div className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none select-none" style={{ opacity: 0.03 }}>
          <span className="heading" style={{ fontSize: 'clamp(20rem, 30vw, 36rem)', lineHeight: 1, color: '#fff' }}>
            {String(formation.id.replace('c', '')).padStart(2, '0')}
          </span>
        </div>

        <div className="section-inner px-6 md:px-10 pb-20 relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-10"
          >
            <Link href="/formations" className="label transition-colors" style={{ color: 'rgba(240,240,250,0.3)', letterSpacing: '0.1em', fontSize: '0.62rem' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.7)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.3)' }}
            >
              Formations
            </Link>
            <span style={{ color: 'rgba(240,240,250,0.15)' }}>—</span>
            <span className="label" style={{ color: '#F97316', fontSize: '0.62rem' }}>{formation.tag}</span>
          </motion.div>

          {/* Titre */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="heading mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 0.92, color: '#fff', maxWidth: '900px' }}
          >
            {formation.title}
          </motion.h1>

          {/* Description courte */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ color: 'rgba(240,240,250,0.5)', fontFamily: 'var(--font-body)', fontSize: '1.05rem', maxWidth: '560px', lineHeight: 1.65, marginBottom: '3rem' }}
          >
            {formation.description}
          </motion.p>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-8 mb-12"
            style={{ borderTop: '1px solid rgba(240,240,250,0.08)', paddingTop: '2rem' }}
          >
            {[
              { label: 'Durée',  value: formation.duration },
              { label: 'Niveau', value: formation.level },
              { label: 'Format', value: formation.format },
              { label: 'Public', value: formation.audience },
            ].map((item) => (
              <div key={item.label}>
                <p className="label mb-1" style={{ color: 'rgba(240,240,250,0.25)', fontSize: '0.6rem' }}>{item.label}</p>
                <p style={{ color: 'rgba(240,240,250,0.8)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.85rem' }}>
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button onClick={() => openModal()} className="btn btn-solid" style={{ fontSize: '0.8rem' }}>
              S&apos;inscrire à la prochaine session →
            </button>
            <a href="#sessions" className="btn" style={{ fontSize: '0.8rem' }}>
              Voir les sessions
            </a>
          </motion.div>
        </div>

        {/* Ligne de séparation animée */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(249,115,22,0.5), transparent)', transformOrigin: 'left' }}
        />
      </section>

      {/* ═══════════════════════════════════════
          À PROPOS — Fond blanc
      ═══════════════════════════════════════ */}
      <section ref={aboutRef} className="section-pad" style={{ background: '#fff' }}>
        <div className="section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Gauche */}
            <div>
              <motion.p variants={fadeUp} initial="hidden" animate={aboutIn ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-4" style={{ color: 'rgba(0,0,0,0.3)' }}>
                À propos
              </motion.p>
              <motion.h2 variants={fadeUp} initial="hidden" animate={aboutIn ? 'show' : 'hidden'} transition={{ duration: 0.7, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading mb-6" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'rgba(0,0,0,0.88)', lineHeight: 1.05 }}>
                Cette formation est faite pour vous
              </motion.h2>
              <motion.p variants={fadeUp} initial="hidden" animate={aboutIn ? 'show' : 'hidden'} transition={{ duration: 0.6, delay: 0.2 }} style={{ color: 'rgba(0,0,0,0.55)', fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.75 }}>
                {formation.longDescription}
              </motion.p>
            </div>

            {/* Droite — Objectifs */}
            <div>
              <motion.p variants={fadeUp} initial="hidden" animate={aboutIn ? 'show' : 'hidden'} transition={{ duration: 0.5, delay: 0.15 }} className="label mb-8" style={{ color: 'rgba(0,0,0,0.3)' }}>
                Objectifs
              </motion.p>
              <div className="flex flex-col">
                {formation.objectives.map((obj, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate={aboutIn ? 'show' : 'hidden'}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="flex gap-5 py-5"
                    style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}
                  >
                    <span className="heading flex-shrink-0" style={{ fontSize: '0.85rem', color: '#F97316', marginTop: '2px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p style={{ color: 'rgba(0,0,0,0.7)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      {obj}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PROGRAMME — Fond noir
      ═══════════════════════════════════════ */}
      <section ref={progRef} className="section-pad" style={{ background: '#000' }}>
        <div className="section-inner">
          <motion.p variants={fadeUp} initial="hidden" animate={progIn ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-5" style={{ color: 'rgba(240,240,250,0.3)' }}>
            Programme
          </motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={progIn ? 'show' : 'hidden'} transition={{ duration: 0.7, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading mb-16" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'rgba(240,240,250,1)' }}>
            Contenu de la formation
          </motion.h2>

          <div style={{ borderTop: '1px solid rgba(240,240,250,0.08)' }}>
            {formation.modules.map((mod, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                animate={progIn ? 'show' : 'hidden'}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="flex flex-col md:flex-row md:items-start gap-6 py-8"
                style={{ borderBottom: '1px solid rgba(240,240,250,0.07)' }}
              >
                {/* Numéro + titre */}
                <div className="flex items-start gap-5 md:w-64 flex-shrink-0">
                  <span className="heading" style={{ fontSize: '0.8rem', color: '#F97316', marginTop: '3px', minWidth: '2ch' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="heading" style={{ fontSize: '1.1rem', color: 'rgba(240,240,250,0.85)', letterSpacing: '0.04em' }}>
                    {mod.title}
                  </h3>
                </div>
                {/* Topics */}
                <div className="flex flex-wrap gap-2 flex-1 md:pt-1">
                  {mod.topics.map((topic) => (
                    <span
                      key={topic}
                      style={{
                        padding: '4px 12px',
                        border: '1px solid rgba(240,240,250,0.12)',
                        color: 'rgba(240,240,250,0.5)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.78rem',
                      }}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SESSIONS — Fond blanc
      ═══════════════════════════════════════ */}
      <section id="sessions" ref={sessionsRef} className="section-pad" style={{ background: '#f8f8f6' }}>
        <div className="section-inner">
          <motion.p variants={fadeUp} initial="hidden" animate={sessionsIn ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-5" style={{ color: 'rgba(0,0,0,0.3)' }}>
            Prochaines sessions
          </motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={sessionsIn ? 'show' : 'hidden'} transition={{ duration: 0.7, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading mb-16" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'rgba(0,0,0,0.88)' }}>
            Choisissez votre session
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0" style={{ border: '1px solid rgba(0,0,0,0.08)' }}>
            {formation.sessions.map((session, i) => {
              const full = session.spotsLeft === 0
              const color = spotsColor(session.spotsLeft, session.spots)
              return (
                <motion.div
                  key={session.id}
                  variants={fadeUp}
                  initial="hidden"
                  animate={sessionsIn ? 'show' : 'hidden'}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex flex-col p-8"
                  style={{
                    borderRight: i < formation.sessions.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none',
                    background: full ? 'rgba(0,0,0,0.02)' : '#fff',
                    opacity: full ? 0.6 : 1,
                  }}
                >
                  {/* Date */}
                  <p className="heading mb-1" style={{ fontSize: '1.4rem', color: 'rgba(0,0,0,0.85)', letterSpacing: '0.02em' }}>
                    {formatDate(session.startDate)}
                  </p>
                  <p style={{ color: 'rgba(0,0,0,0.35)', fontFamily: 'var(--font-body)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
                    au {formatDate(session.endDate)}
                  </p>

                  {/* Lieu */}
                  <p className="label mb-1" style={{ color: 'rgba(0,0,0,0.25)', fontSize: '0.58rem' }}>Lieu</p>
                  <p style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'var(--font-body)', fontSize: '0.85rem', marginBottom: '0.4rem', fontWeight: 500 }}>
                    {session.city}
                  </p>
                  <p style={{ color: 'rgba(0,0,0,0.35)', fontFamily: 'var(--font-body)', fontSize: '0.75rem', marginBottom: '2rem' }}>
                    {session.location}
                  </p>

                  {/* Places */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="label mb-0.5" style={{ color: 'rgba(0,0,0,0.25)', fontSize: '0.58rem' }}>Places</p>
                      <p style={{ fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.85rem', color }}>
                        {full ? 'Complet' : `${session.spotsLeft} / ${session.spots} disponibles`}
                      </p>
                    </div>
                    {/* Barre de remplissage */}
                    <div style={{ width: 60, height: 3, background: 'rgba(0,0,0,0.08)', borderRadius: 0 }}>
                      <div style={{ width: `${((session.spots - session.spotsLeft) / session.spots) * 100}%`, height: '100%', background: color, transition: 'width 0.8s ease' }} />
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => !full && openModal(session)}
                    disabled={full}
                    className="btn mt-auto"
                    style={{
                      background: full ? 'transparent' : 'rgba(0,0,0,0.88)',
                      color: full ? 'rgba(0,0,0,0.3)' : '#fff',
                      borderColor: full ? 'rgba(0,0,0,0.12)' : 'transparent',
                      cursor: full ? 'not-allowed' : 'pointer',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                    }}
                  >
                    {full ? 'Session complète' : "S'inscrire à cette session →"}
                  </button>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA FINAL — Fond noir
      ═══════════════════════════════════════ */}
      <section className="section-pad" style={{ background: '#000' }}>
        <div className="section-inner px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div>
              <p className="label mb-5" style={{ color: 'rgba(240,240,250,0.25)' }}>Prêt à commencer ?</p>
              <h2 className="heading" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: '#fff', maxWidth: '600px', lineHeight: 0.95 }}>
                Rejoignez la prochaine
                session {firstAvailable && (
                  <span style={{ color: '#F97316' }}>
                    {new Date(firstAvailable.startDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                  </span>
                )}
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <button onClick={() => openModal()} className="btn btn-solid" style={{ fontSize: '0.82rem' }}>
                S&apos;inscrire maintenant →
              </button>
              <Link href="/formations" className="btn" style={{ fontSize: '0.82rem' }}>
                Voir d&apos;autres formations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modal d'inscription */}
      {showModal && (
        <RegisterModal
          formation={formation}
          session={selectedSession}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
