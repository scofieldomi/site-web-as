'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { partners } from '@/data/mock'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0 },
}

export default function PartenairesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="partenaires" ref={ref} className="section-pad" style={{ background: '#000' }}>
      <div className="section-inner">
        {/* Header */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.6 }}
          className="label mb-5"
        >
          Réseau
        </motion.p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="heading"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'rgba(240,240,250,1)' }}
          >
            Nos partenaires
          </motion.h2>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/soumettre" className="btn">
              Soumettre une formation →
            </Link>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="divider mb-12" />

        {/* Partners grid */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-0">
          {partners.map((p, i) => (
            <motion.div
              key={p.id}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="flex flex-col items-center justify-center py-8 px-4 group cursor-pointer transition-all duration-200"
              style={{ borderRight: '1px solid rgba(240,240,250,0.07)', borderBottom: '1px solid rgba(240,240,250,0.07)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(240,240,250,0.03)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center text-white text-xs font-bold mb-2 transition-transform duration-200 group-hover:scale-110"
                style={{ background: p.color }}
              >
                {p.initials}
              </div>
              <span
                className="label text-center"
                style={{ color: 'rgba(240,240,250,0.25)', fontSize: '0.55rem', letterSpacing: '0.1em' }}
              >
                {p.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA block */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 flex flex-col md:flex-row md:items-center justify-between gap-6 py-10"
          style={{ borderTop: '1px solid rgba(240,240,250,0.1)' }}
        >
          <div>
            <h3
              className="heading mb-2"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', color: 'rgba(240,240,250,0.9)' }}
            >
              Vous avez organisé une formation ?
            </h3>
            <p
              className="text-sm"
              style={{ color: 'rgba(240,240,250,0.4)', fontFamily: 'var(--font-body)', maxWidth: '500px' }}
            >
              Partagez votre action. Chaque formation validée apparaît sur la carte et contribue à mesurer l&apos;impact collectif.
            </p>
          </div>
          <Link href="/soumettre" className="btn btn-solid flex-shrink-0">
            Soumettre
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
