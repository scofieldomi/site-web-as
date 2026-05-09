'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedCounter from '@/components/shared/AnimatedCounter'
import { stats } from '@/data/mock'

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

// ─── Thème BLANC (section 4) ───
const T = {
  bg:      '#f8f8f6',
  label:   'rgba(0,0,0,0.35)',
  heading: 'rgba(0,0,0,0.88)',
  body:    'rgba(0,0,0,0.45)',
  divider: 'rgba(0,0,0,0.08)',
  accent:  '#F97316',
  border:  '1px solid rgba(0,0,0,0.07)',
}

export default function ImpactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="impact"
      ref={ref}
      className="section-pad"
      style={{ background: T.bg, borderTop: T.border, borderBottom: T.border }}
    >
      <div className="section-inner">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.6 }}
          className="label mb-14 text-center"
          style={{ color: T.label }}
        >
          Impact
        </motion.p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center py-12 px-4"
              style={{ borderRight: i < stats.length - 1 ? T.border : 'none' }}
            >
              <div
                className="heading mb-3"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: T.accent, letterSpacing: '-0.01em' }}
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} trigger={isInView} />
              </div>
              <p className="label" style={{ color: T.label, lineHeight: 1.5 }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-center mt-20"
          style={{ borderTop: T.border, paddingTop: '4rem' }}
        >
          <blockquote
            className="heading"
            style={{
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              color: 'rgba(0,0,0,0.35)',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: 1.2,
            }}
          >
            &ldquo;L&apos;Afrique numérique se construira
            <br />
            par les Africains, pour les Africains.&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}
