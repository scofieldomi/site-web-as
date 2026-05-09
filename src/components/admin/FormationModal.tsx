'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import type { Formation } from '@/types'
import { formatDate } from '@/lib/utils'

interface Props {
  formation: Formation | null
  onClose: () => void
  onApprove: (id: string) => void
  onReject: (id: string) => void
}

const statusLabel: Record<string, string> = { pending: 'En attente', approved: 'Validé', rejected: 'Rejeté' }
const statusColor: Record<string, string> = {
  pending:  'rgba(234,179,8,0.8)',
  approved: 'rgba(34,197,94,0.8)',
  rejected: 'rgba(239,68,68,0.8)',
}

export default function FormationModal({ formation, onClose, onApprove, onReject }: Props) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [onClose])

  return (
    <AnimatePresence>
      {formation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-2xl max-h-[90svh] overflow-y-auto"
            style={{ background: '#0a0a0a', border: '1px solid rgba(240,240,250,0.12)' }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between p-8"
              style={{ borderBottom: '1px solid rgba(240,240,250,0.08)' }}
            >
              <div>
                <p className="label mb-3" style={{ color: statusColor[formation.status] }}>
                  {statusLabel[formation.status]}
                </p>
                <h2
                  className="heading"
                  style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)', color: 'rgba(240,240,250,0.9)' }}
                >
                  {formation.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="label transition-colors duration-200 ml-4"
                style={{ color: 'rgba(240,240,250,0.3)', fontSize: '1.2rem', lineHeight: 1, marginTop: '0.2rem', cursor: 'pointer' }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(240,240,250,0.8)' }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(240,240,250,0.3)' }}
              >
                ✕
              </button>
            </div>

            {/* Info grid */}
            <div className="p-8 grid grid-cols-2 gap-y-8 gap-x-8">
              {[
                ['Point focal', formation.focalPoint],
                ['Email', formation.email],
                ['Pays', formation.country],
                ['Date', formatDate(formation.date)],
                ['Participants', `${formation.participants}`],
                ['Niveau', formation.level],
                ['Durée', formation.duration],
                ['Soumis le', formatDate(formation.submittedAt)],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="label mb-1" style={{ color: 'rgba(240,240,250,0.25)' }}>{k}</p>
                  <p style={{ color: 'rgba(240,240,250,0.75)', fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}>{v}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="px-8 pb-8">
              <p className="label mb-3" style={{ color: 'rgba(240,240,250,0.25)' }}>Description</p>
              <p
                className="text-sm leading-relaxed p-4"
                style={{
                  color: 'rgba(240,240,250,0.6)',
                  fontFamily: 'var(--font-body)',
                  background: 'rgba(240,240,250,0.03)',
                  border: '1px solid rgba(240,240,250,0.07)',
                }}
              >
                {formation.description}
              </p>
            </div>

            {/* Actions */}
            {formation.status === 'pending' ? (
              <div
                className="flex gap-0"
                style={{ borderTop: '1px solid rgba(240,240,250,0.08)' }}
              >
                <button
                  onClick={() => { onApprove(formation.id); onClose() }}
                  className="flex-1 py-5 label transition-all duration-200"
                  style={{ color: 'rgba(34,197,94,0.6)', borderRight: '1px solid rgba(240,240,250,0.08)', cursor: 'pointer' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(34,197,94,1)'; (e.currentTarget as HTMLElement).style.background = 'rgba(34,197,94,0.05)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(34,197,94,0.6)'; (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                >
                  Valider
                </button>
                <button
                  onClick={() => { onReject(formation.id); onClose() }}
                  className="flex-1 py-5 label transition-all duration-200"
                  style={{ color: 'rgba(239,68,68,0.6)', cursor: 'pointer' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,68,68,1)'; (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.05)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,68,68,0.6)'; (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                >
                  Rejeter
                </button>
              </div>
            ) : (
              <div style={{ borderTop: '1px solid rgba(240,240,250,0.08)' }}>
                <button
                  onClick={onClose}
                  className="w-full py-5 label transition-all duration-200"
                  style={{ color: 'rgba(240,240,250,0.3)', cursor: 'pointer' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.7)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.3)' }}
                >
                  Fermer
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
