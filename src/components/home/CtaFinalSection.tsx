'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

// ─── Thème BLANC (section 6) ───
const T = {
  bg:      '#ffffff',
  label:   'rgba(0,0,0,0.3)',
  heading: 'rgba(0,0,0,0.88)',
  body:    'rgba(0,0,0,0.45)',
  trust:   'rgba(0,0,0,0.22)',
}

export default function CtaFinalSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      ref={ref}
      className="section-full flex items-center justify-center"
      style={{ background: T.bg, minHeight: '70svh' }}
    >
      {/* Radial orange très subtil */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(249,115,22,0.05) 0%, transparent 60%)' }}
      />

      <div className="section-inner px-6 md:px-10 text-center relative z-10 py-24">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="label mb-8"
          style={{ color: T.label }}
        >
          Rejoindre le mouvement
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="heading"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            color: T.heading,
            maxWidth: '800px',
            margin: '0 auto 2.5rem',
          }}
        >
          African Skills
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-sm leading-relaxed mb-12 mx-auto"
          style={{ color: T.body, maxWidth: '440px', fontFamily: 'var(--font-body)' }}
        >
          Formateurs, organisations, entreprises — ensemble, nous construisons le futur numérique de l&apos;Afrique.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* Sur fond blanc : btn-solid = fond noir */}
          <Link
            href="/soumettre"
            className="btn"
            style={{
              background: 'rgba(0,0,0,0.88)',
              color: '#fff',
              borderColor: 'transparent',
            }}
          >
            Soumettre une formation
          </Link>
          <a
            href="mailto:contact@african-skills.org"
            className="btn"
            style={{ borderColor: 'rgba(0,0,0,0.25)', color: 'rgba(0,0,0,0.7)' }}
          >
            Nous contacter
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-10 mt-16"
        >
          {['Validation sous 48h', 'Visible sur la carte Afrique', '58 partenaires actifs'].map((item) => (
            <span key={item} className="label" style={{ color: T.trust }}>
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
