'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import type { CatalogFormation, Session } from '@/types'

interface Props {
  formation: CatalogFormation
  session: Session | null
  onClose: () => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function RegisterModal({ formation, session, onClose }: Props) {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', telephone: '', organisation: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  function change(k: string, v: string) { setForm((p) => ({ ...p, [k]: v })) }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.nom || !form.prenom || !form.email) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setDone(true)
    toast.success('Inscription enregistrée — vous recevrez une confirmation par email.')
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full sm:max-w-lg max-h-[92svh] overflow-y-auto"
          style={{ background: '#0a0a0a', border: '1px solid rgba(240,240,250,0.1)' }}
        >
          {done ? (
            <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6" style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)' }}>
                <span style={{ color: 'rgba(34,197,94,0.9)', fontSize: '1.2rem' }}>✓</span>
              </div>
              <p className="heading mb-3" style={{ fontSize: '1.6rem', color: 'rgba(240,240,250,0.9)' }}>Inscription reçue</p>
              <p style={{ color: 'rgba(240,240,250,0.4)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                Merci {form.prenom}. Vous recevrez une confirmation à <strong style={{ color: 'rgba(240,240,250,0.7)' }}>{form.email}</strong> dans les prochaines heures.
              </p>
              <button onClick={onClose} className="btn" style={{ fontSize: '0.75rem' }}>Fermer</button>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-start justify-between p-6" style={{ borderBottom: '1px solid rgba(240,240,250,0.07)' }}>
                <div>
                  <p className="label mb-1" style={{ color: '#F97316', fontSize: '0.6rem' }}>Inscription</p>
                  <p className="heading" style={{ fontSize: '1.2rem', color: 'rgba(240,240,250,0.9)' }}>{formation.title}</p>
                  {session && (
                    <p style={{ color: 'rgba(240,240,250,0.35)', fontFamily: 'var(--font-body)', fontSize: '0.78rem', marginTop: '0.3rem' }}>
                      {formatDate(session.startDate)} · {session.city}
                    </p>
                  )}
                </div>
                <button onClick={onClose} style={{ color: 'rgba(240,240,250,0.3)', fontSize: '1.1rem', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>✕</button>
              </div>

              {/* Form */}
              <form onSubmit={submit} className="p-6 flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-5">
                  <Field label="Prénom *" placeholder="Amara" value={form.prenom} onChange={(v) => change('prenom', v)} required />
                  <Field label="Nom *" placeholder="Diallo" value={form.nom} onChange={(v) => change('nom', v)} required />
                </div>
                <Field label="Email *" type="email" placeholder="amara@exemple.com" value={form.email} onChange={(v) => change('email', v)} required />
                <Field label="Téléphone" type="tel" placeholder="+226 70 00 00 00" value={form.telephone} onChange={(v) => change('telephone', v)} />
                <Field label="Organisation" placeholder="Nom de votre structure (optionnel)" value={form.organisation} onChange={(v) => change('organisation', v)} />

                <button
                  type="submit"
                  disabled={loading || !form.nom || !form.prenom || !form.email}
                  className="btn btn-solid w-full justify-center"
                  style={{ fontSize: '0.8rem', marginTop: '0.5rem', opacity: (!form.nom || !form.prenom || !form.email) ? 0.4 : 1 }}
                >
                  {loading ? (
                    <span className="flex items-center gap-3">
                      <span className="w-3 h-3 border border-black/40 border-t-black rounded-full animate-spin" />
                      Envoi en cours…
                    </span>
                  ) : "Confirmer l'inscription →"}
                </button>

                <p style={{ color: 'rgba(240,240,250,0.2)', fontFamily: 'var(--font-body)', fontSize: '0.68rem', textAlign: 'center', lineHeight: 1.5 }}>
                  Vos données sont utilisées uniquement pour cette inscription. Aucun spam.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function Field({ label, type = 'text', placeholder, value, onChange, required = false }: {
  label: string; type?: string; placeholder: string; value: string
  onChange: (v: string) => void; required?: boolean
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="field"
      />
    </div>
  )
}
