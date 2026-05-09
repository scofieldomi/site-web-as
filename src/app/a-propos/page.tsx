'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }

const T = {
  bg:      '#f2f2f0',
  bgAlt:   '#eaeae7',
  heading: 'rgba(0,0,0,0.88)',
  body:    'rgba(0,0,0,0.55)',
  label:   'rgba(0,0,0,0.32)',
  divider: 'rgba(0,0,0,0.08)',
  accent:  '#F97316',
}

const values = [
  { num: '01', title: 'Ancrage local',        desc: 'Nos formations sont pensées pour les réalités africaines, animées par des formateurs issus du continent, dans les langues et contextes locaux.' },
  { num: '02', title: 'Excellence pratique',  desc: 'Chaque programme est orienté compétences concrètes et résultats mesurables. Pas de théorie sans application directe sur le terrain.' },
  { num: '03', title: 'Impact collectif',     desc: 'Nous mesurons notre succès à l\'aune de l\'impact réel : emplois créés, entreprises transformées, territoires numérisés.' },
  { num: '04', title: 'Partenariat ouvert',   desc: 'Organisations publiques, entreprises privées, ONG ou bailleurs — toute structure partageant notre vision peut devenir partenaire.' },
]

const chiffres = [
  { value: '2019',    label: 'Année de création' },
  { value: '12 847+', label: 'Personnes formées' },
  { value: '23',      label: 'Pays touchés' },
  { value: '347+',    label: 'Formations réalisées' },
]

export default function AProposPage() {
  const obj1Ref  = useRef(null)
  const obj2Ref  = useRef(null)
  const valRef   = useRef(null)
  const chiffRef = useRef(null)

  const obj1In  = useInView(obj1Ref,  { once: true, margin: '-60px' })
  const obj2In  = useInView(obj2Ref,  { once: true, margin: '-60px' })
  const valIn   = useInView(valRef,   { once: true, margin: '-60px' })
  const chiffIn = useInView(chiffRef, { once: true, margin: '-60px' })

  return (
    <div style={{ background: T.bg }}>

      {/* ═══ HERO ═══ */}
      <section
        className="section-pad"
        style={{ background: '#0a0a0a', minHeight: '70svh', display: 'flex', alignItems: 'flex-end' }}
      >
        <div className="section-inner">
          <motion.p
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="label mb-6" style={{ color: 'rgba(240,240,250,0.3)' }}
          >
            Qui sommes-nous
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22,1,0.36,1], delay: 0.1 }}
            className="heading mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', color: '#fff', lineHeight: 0.92, maxWidth: '900px' }}
          >
            Former l&apos;Afrique.<br />
            <span style={{ color: T.accent }}>Transformer</span><br />
            les entreprises.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
            style={{ color: 'rgba(240,240,250,0.45)', fontFamily: 'var(--font-body)', fontSize: '1.05rem', maxWidth: '540px', lineHeight: 1.7 }}
          >
            African Skills est une organisation spécialisée dans la formation initiale aux compétences numériques en Afrique.
            Depuis 2019, nous agissons sur deux fronts complémentaires pour accélérer le développement digital du continent.
          </motion.p>
        </div>
      </section>

      {/* ═══ CHIFFRES ═══ */}
      <section ref={chiffRef} className="section-pad" style={{ background: T.bgAlt }}>
        <div className="section-inner">
          <div className="grid grid-cols-2 lg:grid-cols-4" style={{ border: `1px solid ${T.divider}` }}>
            {chiffres.map((c, i) => (
              <motion.div
                key={c.label}
                variants={fadeUp} initial="hidden" animate={chiffIn ? 'show' : 'hidden'}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center py-10 px-4"
                style={{ borderRight: i < chiffres.length - 1 ? `1px solid ${T.divider}` : 'none' }}
              >
                <p className="heading mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: T.accent }}>{c.value}</p>
                <p className="label" style={{ color: T.label }}>{c.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OBJECTIF 1 ═══ */}
      <section ref={obj1Ref} className="section-pad" style={{ background: T.bg }}>
        <div className="section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <motion.p variants={fadeUp} initial="hidden" animate={obj1In ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-4" style={{ color: T.accent }}>
                Objectif 01
              </motion.p>
              <motion.h2 variants={fadeUp} initial="hidden" animate={obj1In ? 'show' : 'hidden'} transition={{ duration: 0.75, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: T.heading, lineHeight: 1.0 }}>
                Former une masse critique d&apos;Africains dans le numérique
              </motion.h2>
            </div>
            <div>
              <motion.p variants={fadeUp} initial="hidden" animate={obj1In ? 'show' : 'hidden'} transition={{ duration: 0.6, delay: 0.2 }} style={{ color: T.body, fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                L&apos;Afrique compte plus de 700 millions de personnes de moins de 30 ans. Cette génération doit être équipée des compétences numériques pour participer pleinement à l&apos;économie mondiale et construire les solutions de demain sur le continent.
              </motion.p>
              <motion.p variants={fadeUp} initial="hidden" animate={obj1In ? 'show' : 'hidden'} transition={{ duration: 0.6, delay: 0.3 }} style={{ color: T.body, fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                Notre ambition : atteindre <strong style={{ color: T.heading }}>100 000 personnes formées d&apos;ici 2027</strong> à travers tout le continent, en partant des fondamentaux numériques jusqu&apos;aux compétences avancées en intelligence artificielle, développement web et cybersécurité.
              </motion.p>
              <motion.div variants={fadeUp} initial="hidden" animate={obj1In ? 'show' : 'hidden'} transition={{ duration: 0.5, delay: 0.4 }} style={{ borderTop: `1px solid ${T.divider}`, paddingTop: '1.5rem' }}>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { v: '12 847+', l: 'Personnes déjà formées' },
                    { v: '5 pays',  l: 'Cœur d\'intervention' },
                    { v: '100 k',   l: 'Objectif 2027' },
                    { v: '3 niveaux', l: 'De débutant à expert' },
                  ].map((item) => (
                    <div key={item.l}>
                      <p className="heading mb-0.5" style={{ fontSize: '1.4rem', color: T.accent }}>{item.v}</p>
                      <p className="label" style={{ color: T.label, fontSize: '0.6rem' }}>{item.l}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ OBJECTIF 2 ═══ */}
      <section ref={obj2Ref} className="section-pad" style={{ background: '#0a0a0a' }}>
        <div className="section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <motion.p variants={fadeUp} initial="hidden" animate={obj2In ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-4" style={{ color: T.accent }}>
                Objectif 02
              </motion.p>
              <motion.h2 variants={fadeUp} initial="hidden" animate={obj2In ? 'show' : 'hidden'} transition={{ duration: 0.75, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff', lineHeight: 1.0 }}>
                Accélérer la transformation digitale des entreprises
              </motion.h2>
            </div>
            <div>
              <motion.p variants={fadeUp} initial="hidden" animate={obj2In ? 'show' : 'hidden'} transition={{ duration: 0.6, delay: 0.2 }} style={{ color: 'rgba(240,240,250,0.5)', fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Les entreprises africaines — PME, grandes structures, institutions publiques — ont besoin de monter en compétences numériques pour rester compétitives et saisir les opportunités de la révolution digitale.
              </motion.p>
              <motion.p variants={fadeUp} initial="hidden" animate={obj2In ? 'show' : 'hidden'} transition={{ duration: 0.6, delay: 0.3 }} style={{ color: 'rgba(240,240,250,0.5)', fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                Nous accompagnons les organisations dans leur montée en compétences : de la <strong style={{ color: 'rgba(240,240,250,0.85)' }}>sensibilisation au numérique</strong> pour les équipes, à des formations spécialisées en IA, marketing digital et cybersécurité pour les profils techniques et managériaux.
              </motion.p>
              <motion.div variants={fadeUp} initial="hidden" animate={obj2In ? 'show' : 'hidden'} transition={{ duration: 0.5, delay: 0.4 }} style={{ borderTop: '1px solid rgba(240,240,250,0.08)', paddingTop: '1.5rem' }}>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { v: '58+',      l: 'Entreprises partenaires' },
                    { v: '5 formats', l: 'De formation disponibles' },
                    { v: 'Sur-mesure', l: 'Programmes adaptés' },
                    { v: '48h',       l: 'Délai de réponse max.' },
                  ].map((item) => (
                    <div key={item.l}>
                      <p className="heading mb-0.5" style={{ fontSize: '1.4rem', color: T.accent }}>{item.v}</p>
                      <p className="label" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.6rem' }}>{item.l}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VALEURS ═══ */}
      <section ref={valRef} className="section-pad" style={{ background: T.bgAlt }}>
        <div className="section-inner">
          <motion.p variants={fadeUp} initial="hidden" animate={valIn ? 'show' : 'hidden'} transition={{ duration: 0.5 }} className="label mb-5" style={{ color: T.label }}>
            Ce qui nous guide
          </motion.p>
          <motion.h2 variants={fadeUp} initial="hidden" animate={valIn ? 'show' : 'hidden'} transition={{ duration: 0.75, ease: [0.22,1,0.36,1], delay: 0.1 }} className="heading mb-16" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: T.heading }}>
            Nos valeurs
          </motion.h2>
          <div style={{ borderTop: `1px solid ${T.divider}` }}>
            {values.map((v, i) => (
              <motion.div
                key={v.num}
                variants={fadeUp} initial="hidden" animate={valIn ? 'show' : 'hidden'}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                className="flex flex-col md:flex-row md:items-start gap-6 py-8"
                style={{ borderBottom: `1px solid ${T.divider}` }}
              >
                <span className="heading flex-shrink-0" style={{ fontSize: '0.8rem', color: T.accent, minWidth: '3ch' }}>{v.num}</span>
                <h3 className="heading md:w-56 flex-shrink-0" style={{ fontSize: '1.1rem', color: T.heading }}>{v.title}</h3>
                <p style={{ color: T.body, fontFamily: 'var(--font-body)', fontSize: '0.95rem', lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="section-pad" style={{ background: T.bg }}>
        <div className="section-inner">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10" style={{ borderTop: `1px solid ${T.divider}`, paddingTop: '4rem' }}>
            <div>
              <p className="label mb-4" style={{ color: T.label }}>Rejoindre l&apos;initiative</p>
              <h2 className="heading" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: T.heading, maxWidth: '560px', lineHeight: 1.0 }}>
                Construisons ensemble le futur numérique de l&apos;Afrique
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link href="/soumettre" className="btn" style={{ borderColor: 'rgba(0,0,0,0.25)', color: 'rgba(0,0,0,0.8)', fontSize: '0.78rem', fontWeight: 700 }}>
                Soumettre une formation
              </Link>
              <Link href="/formations" className="btn" style={{ background: 'rgba(0,0,0,0.88)', color: '#fff', borderColor: 'transparent', fontSize: '0.78rem', fontWeight: 700 }}>
                Voir les formations →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
