'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { countries } from '@/data/mock'

interface FormData {
  focalPoint: string
  email: string
  country: string
  title: string
  description: string
  date: string
  participants: string
}

interface FormErrors { [key: string]: string }

const initial: FormData = {
  focalPoint: '', email: '', country: '',
  title: '', description: '', date: '', participants: '',
}

function validateEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
}

export default function SoumettreForm() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  function validate(d: FormData): FormErrors {
    const e: FormErrors = {}
    if (!d.focalPoint.trim()) e.focalPoint = 'Requis'
    if (!d.email.trim()) e.email = 'Requis'
    else if (!validateEmail(d.email)) e.email = 'Email invalide'
    if (!d.country) e.country = 'Requis'
    if (!d.title.trim()) e.title = 'Requis'
    if (!d.description.trim()) e.description = 'Requis'
    else if (d.description.trim().length < 30) e.description = 'Minimum 30 caractères'
    if (!d.date) e.date = 'Requis'
    if (!d.participants) e.participants = 'Requis'
    else if (parseInt(d.participants) < 1) e.participants = 'Min. 1'
    return e
  }

  function change(k: keyof FormData, v: string) {
    const next = { ...data, [k]: v }
    setData(next)
    if (touched[k]) setErrors((p) => ({ ...p, [k]: validate(next)[k] || '' }))
  }

  function blur(k: keyof FormData) {
    setTouched((p) => ({ ...p, [k]: true }))
    setErrors((p) => ({ ...p, [k]: validate(data)[k] || '' }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const allTouched = Object.keys(initial).reduce((a, k) => ({ ...a, [k]: true }), {})
    setTouched(allTouched)
    const errs = validate(data)
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSubmitted(true)
    toast.success('Formation soumise. Examen sous 48h.')
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-24 text-center"
      >
        <p className="label mb-6" style={{ color: '#F97316' }}>Soumission reçue</p>
        <h2 className="heading mb-6" style={{ fontSize: '2.5rem', color: 'rgba(240,240,250,0.9)' }}>
          Merci pour votre contribution
        </h2>
        <p className="mb-10 text-sm" style={{ color: 'rgba(240,240,250,0.4)', fontFamily: 'var(--font-body)' }}>
          Notre équipe examinera votre dossier sous 48h.
        </p>
        <button
          onClick={() => { setSubmitted(false); setData(initial); setFiles([]); setTouched({}) }}
          className="btn"
        >
          Soumettre une autre formation
        </button>
      </motion.div>
    )
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={submit}
      noValidate
    >
      {/* Section 1 */}
      <div className="mb-16">
        <p className="label mb-2" style={{ color: 'rgba(240,240,250,0.3)' }}>01</p>
        <h3 className="heading mb-10" style={{ fontSize: '1.6rem', color: 'rgba(240,240,250,0.8)' }}>
          Point focal
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          <Field label="Nom et prénom" type="text" placeholder="Amara Diallo"
            value={data.focalPoint} error={errors.focalPoint}
            onChange={(v) => change('focalPoint', v)} onBlur={() => blur('focalPoint')} />
          <Field label="Adresse email" type="email" placeholder="amara@organisation.org"
            value={data.email} error={errors.email}
            onChange={(v) => change('email', v)} onBlur={() => blur('email')} />
          <div>
            <label className="field-label">Pays *</label>
            <select
              value={data.country}
              onChange={(e) => change('country', e.target.value)}
              onBlur={() => blur('country')}
              className={`field ${errors.country ? 'field-error' : ''}`}
              style={{ background: 'transparent', appearance: 'none', cursor: 'pointer' }}
            >
              <option value="" disabled style={{ background: '#111' }}>Sélectionner un pays</option>
              {countries.map((c) => (
                <option key={c.code} value={c.name} style={{ background: '#111' }}>{c.name}</option>
              ))}
            </select>
            {errors.country && <p className="label mt-1" style={{ color: '#F97316' }}>{errors.country}</p>}
          </div>
        </div>
      </div>

      <div className="divider mb-16" />

      {/* Section 2 */}
      <div className="mb-16">
        <p className="label mb-2" style={{ color: 'rgba(240,240,250,0.3)' }}>02</p>
        <h3 className="heading mb-10" style={{ fontSize: '1.6rem', color: 'rgba(240,240,250,0.8)' }}>
          Formation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          <div className="md:col-span-2">
            <Field label="Nom de la formation" type="text" placeholder="Initiation au numérique"
              value={data.title} error={errors.title}
              onChange={(v) => change('title', v)} onBlur={() => blur('title')} />
          </div>
          <div className="md:col-span-2">
            <label className="field-label">Description *</label>
            <textarea
              value={data.description}
              onChange={(e) => change('description', e.target.value)}
              onBlur={() => blur('description')}
              rows={4}
              placeholder="Contenu, objectifs et public cible…"
              className={`field ${errors.description ? 'field-error' : ''}`}
              style={{ resize: 'none' }}
            />
            <div className="flex justify-between mt-1">
              {errors.description
                ? <p className="label" style={{ color: '#F97316' }}>{errors.description}</p>
                : <span />
              }
              <p className="label" style={{ color: 'rgba(240,240,250,0.2)' }}>{data.description.length}</p>
            </div>
          </div>
          <Field label="Date" type="date" placeholder=""
            value={data.date} error={errors.date}
            onChange={(v) => change('date', v)} onBlur={() => blur('date')} />
          <Field label="Nombre de participants" type="number" placeholder="30"
            value={data.participants} error={errors.participants}
            onChange={(v) => change('participants', v)} onBlur={() => blur('participants')} />
        </div>
      </div>

      <div className="divider mb-16" />

      {/* Section 3 — Photos */}
      <div className="mb-16">
        <p className="label mb-2" style={{ color: 'rgba(240,240,250,0.3)' }}>03</p>
        <h3 className="heading mb-2" style={{ fontSize: '1.6rem', color: 'rgba(240,240,250,0.8)' }}>
          Photos
          <span className="label ml-3" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.65rem' }}>(optionnel)</span>
        </h3>
        <p className="text-sm mb-8" style={{ color: 'rgba(240,240,250,0.3)', fontFamily: 'var(--font-body)' }}>
          Renforcez votre dossier avec des photos de la session.
        </p>
        <div
          onClick={() => fileRef.current?.click()}
          className="py-10 text-center cursor-pointer transition-all duration-200"
          style={{ border: '1px solid rgba(240,240,250,0.12)' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,240,250,0.3)' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,240,250,0.12)' }}
        >
          <p className="label mb-1">Sélectionner des photos</p>
          <p className="text-xs" style={{ color: 'rgba(240,240,250,0.2)', fontFamily: 'var(--font-body)' }}>
            PNG, JPG, WEBP — max 10 Mo
          </p>
        </div>
        <input
          ref={fileRef}
          type="file" multiple accept="image/*"
          onChange={(e) => e.target.files && setFiles(Array.from(e.target.files))}
          className="hidden"
        />
        {files.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {files.map((f, i) => (
              <span
                key={i}
                className="label flex items-center gap-2 px-3 py-1.5"
                style={{ border: '1px solid rgba(240,240,250,0.15)', color: 'rgba(240,240,250,0.6)', fontSize: '0.6rem' }}
              >
                {f.name}
                <button
                  type="button"
                  onClick={() => setFiles((p) => p.filter((_, j) => j !== i))}
                  style={{ color: 'rgba(240,240,250,0.3)', lineHeight: 1 }}
                >×</button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="divider mb-12" />

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn btn-solid w-full justify-center py-4 text-sm disabled:opacity-40"
      >
        {loading ? (
          <span className="flex items-center gap-3">
            <span className="w-3 h-3 border border-black/40 border-t-black rounded-full animate-spin" />
            Envoi en cours
          </span>
        ) : 'Soumettre la formation'}
      </button>
    </motion.form>
  )
}

function Field({ label, type, placeholder, value, error, onChange, onBlur }: {
  label: string; type: string; placeholder: string; value: string
  error?: string; onChange: (v: string) => void; onBlur: () => void
}) {
  return (
    <div>
      <label className="field-label">{label} *</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`field ${error ? 'field-error' : ''}`}
      />
      {error && <p className="label mt-1" style={{ color: '#F97316' }}>{error}</p>}
    </div>
  )
}
