'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { catalogFormations } from '@/data/mock'

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function FormationsClient() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div style={{ background: '#000', minHeight: '100svh', paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-inner px-6 md:px-10">

        {/* Header */}
        <motion.p variants={fadeUp} initial="hidden" animate="show" transition={{ duration: 0.5 }} className="label mb-5" style={{ color: 'rgba(240,240,250,0.35)' }}>
          Catalogue
        </motion.p>
        <motion.h1 variants={fadeUp} initial="hidden" animate="show" transition={{ duration: 0.7, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'rgba(240,240,250,1)' }}>
          Nos formations
        </motion.h1>
        <motion.p variants={fadeUp} initial="hidden" animate="show" transition={{ duration: 0.6, delay: 0.2 }} className="text-sm leading-relaxed mb-16" style={{ color: 'rgba(240,240,250,0.4)', fontFamily: 'var(--font-body)', maxWidth: '480px' }}>
          Des programmes conçus pour la réalité africaine, animés par des formateurs locaux, avec des résultats mesurables.
        </motion.p>

        <div style={{ height: '1px', background: 'rgba(240,240,250,0.08)' }} />

        {/* Liste */}
        <div ref={ref}>
          {catalogFormations.map((f, i) => (
            <motion.div
              key={f.id}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ borderBottom: '1px solid rgba(240,240,250,0.07)' }}
            >
              <Link
                href={`/formations/${f.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between py-8 gap-4 transition-all duration-200"
                style={{ display: 'flex', paddingLeft: 0 }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = '12px' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = '0' }}
              >
                <div className="flex items-start gap-6 flex-1">
                  <span className="label flex-shrink-0 mt-1" style={{ color: 'rgba(240,240,250,0.2)', fontSize: '0.65rem', minWidth: '2ch' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="heading mb-2 transition-colors duration-200 group-hover:text-white" style={{ fontSize: '1.6rem', color: 'rgba(240,240,250,0.85)' }}>
                      {f.title}
                    </h2>
                    <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(240,240,250,0.35)', fontFamily: 'var(--font-body)', maxWidth: '520px' }}>
                      {f.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <span className="label" style={{ color: 'rgba(240,240,250,0.25)', fontSize: '0.6rem' }}>{f.duration}</span>
                      <span className="label" style={{ color: 'rgba(240,240,250,0.25)', fontSize: '0.6rem' }}>{f.level}</span>
                      <span className="label" style={{ color: '#F97316', fontSize: '0.6rem' }}>{f.sessions.length} sessions à venir</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6 flex-shrink-0">
                  <span className="label hidden sm:block" style={{ color: '#F97316', fontSize: '0.62rem', border: '1px solid rgba(249,115,22,0.3)', padding: '3px 10px' }}>
                    {f.tag}
                  </span>
                  <span className="label transition-all duration-200 group-hover:translate-x-1" style={{ color: 'rgba(240,240,250,0.25)', fontSize: '1.1rem' }}>
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
