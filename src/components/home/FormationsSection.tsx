'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { catalogFormations } from '@/data/mock'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0 },
}

export default function FormationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="formations" ref={ref} className="section-pad" style={{ background: '#000' }}>
      <div className="section-inner">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.6 }}
              className="label mb-5"
            >
              Catalogue
            </motion.p>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="heading"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'rgba(240,240,250,1)' }}
            >
              Nos formations
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-sm leading-relaxed max-w-sm"
            style={{ color: 'rgba(240,240,250,0.45)', fontFamily: 'var(--font-body)' }}
          >
            Des programmes adaptés à tous les niveaux, animés par des formateurs locaux.
          </motion.p>
        </div>

        {/* Divider */}
        <div className="divider" />

        {/* Formations list */}
        <div>
          {catalogFormations.map((f, i) => (
            <motion.div
              key={f.id}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              style={{ borderBottom: '1px solid rgba(240,240,250,0.08)' }}
            >
            <Link
              href={`/formations/${f.slug}`}
              className="group flex items-center justify-between py-7 transition-all duration-200"
              style={{ display: 'flex', paddingLeft: 0 }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = '12px' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = '0' }}
            >
              <div className="flex items-center gap-8">
                <span className="label" style={{ color: 'rgba(240,240,250,0.2)', minWidth: '2ch' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3
                    className="heading mb-1 transition-colors duration-200 group-hover:text-white"
                    style={{ fontSize: '1.5rem', color: 'rgba(240,240,250,0.85)' }}
                  >
                    {f.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: 'rgba(240,240,250,0.35)', fontFamily: 'var(--font-body)', maxWidth: '480px' }}
                  >
                    {f.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 flex-shrink-0 ml-8">
                <span
                  className="label hidden sm:block"
                  style={{ color: '#F97316', fontSize: '0.65rem' }}
                >
                  {f.tag}
                </span>
                <span
                  className="label transition-all duration-200 group-hover:translate-x-1"
                  style={{ color: 'rgba(240,240,250,0.25)', fontSize: '1rem' }}
                >
                  →
                </span>
              </div>
            </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
