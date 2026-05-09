'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const pillars = [
  {
    num: '01',
    title: 'Souveraineté numérique',
    desc: 'Développer les compétences localement pour construire une indépendance technologique durable.',
  },
  {
    num: '02',
    title: 'Emploi local',
    desc: 'Chaque formation crée des débouchés réels : entrepreneuriat, freelance, insertion professionnelle.',
  },
  {
    num: '03',
    title: 'Innovation africaine',
    desc: 'Cultiver une génération qui conçoit des solutions adaptées aux défis spécifiques du continent.',
  },
]

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }

// ─── Thème BLANC (section 2) ───
const T = {
  bg:      '#ffffff',
  label:   'rgba(0,0,0,0.35)',
  heading: 'rgba(0,0,0,0.88)',
  body:    'rgba(0,0,0,0.50)',
  divider: 'rgba(0,0,0,0.10)',
  accent:  '#F97316',
}

export default function MissionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="section-pad" style={{ background: T.bg }}>
      <div className="section-inner">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.6 }}
          className="label mb-6"
          style={{ color: T.label }}
        >
          Notre mission
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="heading mb-20"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', maxWidth: '860px', color: T.heading }}
        >
          Former la prochaine génération
          de talents numériques en Afrique
        </motion.h2>

        <div style={{ height: '1px', background: T.divider, marginBottom: 0 }} />

        <div className="grid grid-cols-1 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'show' : 'hidden'}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              className="py-10 pr-8"
              style={{ borderBottom: `1px solid ${T.divider}` }}
            >
              <p className="label mb-4" style={{ color: T.accent }}>{p.num}</p>
              <h3 className="heading mb-4" style={{ fontSize: '1.3rem', color: T.heading }}>
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: T.body, fontFamily: 'var(--font-body)' }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
