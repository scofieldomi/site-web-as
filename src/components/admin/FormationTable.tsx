'use client'

import { useState } from 'react'
import type { Formation } from '@/types'
import { formatDate } from '@/lib/utils'

interface Props {
  formations: Formation[]
  onView: (id: string) => void
  onApprove: (id: string) => void
  onReject: (id: string) => void
}

const PER_PAGE = 10

const statusLabel: Record<string, string> = {
  pending: 'En attente',
  approved: 'Validé',
  rejected: 'Rejeté',
}

const statusColor: Record<string, string> = {
  pending:  'rgba(234,179,8,0.8)',
  approved: 'rgba(34,197,94,0.8)',
  rejected: 'rgba(239,68,68,0.8)',
}

export default function FormationTable({ formations, onView, onApprove, onReject }: Props) {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(formations.length / PER_PAGE)
  const paginated = formations.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  if (formations.length === 0) {
    return (
      <div
        className="py-20 text-center"
        style={{ borderBottom: '1px solid rgba(240,240,250,0.1)' }}
      >
        <p className="label" style={{ color: 'rgba(240,240,250,0.25)' }}>Aucune formation</p>
      </div>
    )
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(240,240,250,0.1)' }}>
              {['Date', 'Formation', 'Point focal', 'Pays', 'Part.', 'Statut', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="label text-left px-4 py-4"
                  style={{ color: 'rgba(240,240,250,0.25)', fontSize: '0.6rem', letterSpacing: '0.1em', fontWeight: 400 }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((f) => (
              <tr
                key={f.id}
                style={{ borderBottom: '1px solid rgba(240,240,250,0.06)' }}
                className="transition-colors duration-150"
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(240,240,250,0.02)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
              >
                <td className="px-4 py-4 whitespace-nowrap" style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.75rem', fontFamily: 'var(--font-body)' }}>
                  {formatDate(f.date)}
                </td>
                <td className="px-4 py-4">
                  <p style={{ color: 'rgba(240,240,250,0.8)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.8rem' }}>
                    {f.title}
                  </p>
                  <p style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>{f.category}</p>
                </td>
                <td className="px-4 py-4 whitespace-nowrap" style={{ color: 'rgba(240,240,250,0.45)', fontSize: '0.75rem', fontFamily: 'var(--font-body)' }}>
                  {f.focalPoint}
                </td>
                <td className="px-4 py-4 whitespace-nowrap" style={{ color: 'rgba(240,240,250,0.45)', fontSize: '0.75rem', fontFamily: 'var(--font-body)' }}>
                  {f.country}
                </td>
                <td className="px-4 py-4 text-center" style={{ color: 'rgba(240,240,250,0.7)', fontSize: '0.8rem', fontFamily: 'var(--font-heading)' }}>
                  {f.participants}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span
                    className="label"
                    style={{ color: statusColor[f.status], fontSize: '0.6rem' }}
                  >
                    {statusLabel[f.status]}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onView(f.id)}
                      className="label transition-colors duration-200"
                      style={{ color: 'rgba(240,240,250,0.3)', fontSize: '0.6rem', cursor: 'pointer' }}
                      onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(240,240,250,0.8)' }}
                      onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(240,240,250,0.3)' }}
                    >
                      Voir
                    </button>
                    {f.status === 'pending' && (
                      <>
                        <button
                          onClick={() => onApprove(f.id)}
                          className="label transition-colors duration-200"
                          style={{ color: 'rgba(34,197,94,0.5)', fontSize: '0.6rem', cursor: 'pointer' }}
                          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(34,197,94,1)' }}
                          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(34,197,94,0.5)' }}
                        >
                          ✓
                        </button>
                        <button
                          onClick={() => onReject(f.id)}
                          className="label transition-colors duration-200"
                          style={{ color: 'rgba(239,68,68,0.5)', fontSize: '0.6rem', cursor: 'pointer' }}
                          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(239,68,68,1)' }}
                          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(239,68,68,0.5)' }}
                        >
                          ✗
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div
          className="flex items-center justify-between px-4 py-5"
          style={{ borderTop: '1px solid rgba(240,240,250,0.08)' }}
        >
          <p className="label" style={{ color: 'rgba(240,240,250,0.25)' }}>
            {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, formations.length)} / {formations.length}
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn py-2 px-4 text-xs disabled:opacity-20"
            >
              ←
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn py-2 px-4 text-xs disabled:opacity-20"
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
