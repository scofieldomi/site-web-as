'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { formations as mockFormations } from '@/data/mock'
import type { Formation, FormationStatus } from '@/types'
import FormationTable from './FormationTable'
import FormationModal from './FormationModal'

type Tab = 'all' | FormationStatus

const tabs: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'pending', label: 'En attente' },
  { id: 'approved', label: 'Validées' },
  { id: 'rejected', label: 'Rejetées' },
]

export default function AdminDashboard() {
  const [formations, setFormations] = useState<Formation[]>(mockFormations)
  const [activeTab, setActiveTab] = useState<Tab>('all')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const counts = useMemo(() => ({
    all: formations.length,
    pending:  formations.filter((f) => f.status === 'pending').length,
    approved: formations.filter((f) => f.status === 'approved').length,
    rejected: formations.filter((f) => f.status === 'rejected').length,
  }), [formations])

  const filtered = useMemo(() => {
    let list = formations
    if (activeTab !== 'all') list = list.filter((f) => f.status === activeTab)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((f) =>
        f.title.toLowerCase().includes(q) ||
        f.country.toLowerCase().includes(q) ||
        f.focalPoint.toLowerCase().includes(q)
      )
    }
    return list
  }, [formations, activeTab, search])

  const selectedFormation = formations.find((f) => f.id === selectedId) ?? null

  function handleApprove(id: string) {
    setFormations((p) => p.map((f) => f.id === id ? { ...f, status: 'approved' } : f))
    toast.success('Formation validée.')
  }

  function handleReject(id: string) {
    setFormations((p) => p.map((f) => f.id === id ? { ...f, status: 'rejected' } : f))
    toast.error('Formation rejetée.')
  }

  return (
    <div style={{ background: '#000', minHeight: '100svh', paddingTop: '7rem', paddingBottom: '6rem' }}>
      <div className="section-inner px-6 md:px-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <p className="label mb-4" style={{ color: 'rgba(240,240,250,0.3)' }}>Administration</p>
            <h1 className="heading" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'rgba(240,240,250,0.9)' }}>
              Dashboard
            </h1>
          </div>
          <span
            className="label"
            style={{ color: 'rgba(240,240,250,0.2)', fontSize: '0.6rem', border: '1px solid rgba(240,240,250,0.1)', padding: '0.4rem 0.8rem', alignSelf: 'flex-end' }}
          >
            Mode démo — sans authentification
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 mb-0"
          style={{ borderTop: '1px solid rgba(240,240,250,0.1)', borderLeft: '1px solid rgba(240,240,250,0.1)' }}
        >
          {[
            { label: 'Total',      value: counts.all,      color: 'rgba(240,240,250,0.8)' },
            { label: 'En attente', value: counts.pending,  color: 'rgba(234,179,8,0.9)' },
            { label: 'Validées',   value: counts.approved, color: 'rgba(34,197,94,0.9)' },
            { label: 'Rejetées',   value: counts.rejected, color: 'rgba(239,68,68,0.9)' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="p-8"
              style={{ borderRight: '1px solid rgba(240,240,250,0.1)', borderBottom: '1px solid rgba(240,240,250,0.1)' }}
            >
              <p className="label mb-3" style={{ color: 'rgba(240,240,250,0.3)' }}>{s.label}</p>
              <p className="heading" style={{ fontSize: '2.5rem', color: s.color }}>{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div
          className="flex flex-col sm:flex-row gap-0 mb-0"
          style={{ borderTop: '1px solid rgba(240,240,250,0.1)', borderBottom: '1px solid rgba(240,240,250,0.1)', marginTop: '3rem' }}
        >
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="label flex-shrink-0 px-6 py-4 transition-all duration-200"
                style={{
                  color: activeTab === tab.id ? 'rgba(240,240,250,0.9)' : 'rgba(240,240,250,0.3)',
                  borderBottom: activeTab === tab.id ? '2px solid rgba(240,240,250,0.8)' : '2px solid transparent',
                  background: 'none',
                  cursor: 'pointer',
                  marginBottom: '-1px',
                  letterSpacing: '0.1em',
                  fontSize: '0.65rem',
                }}
              >
                {tab.label}
                <span style={{ color: 'rgba(240,240,250,0.25)', marginLeft: '0.5rem' }}>({counts[tab.id]})</span>
              </button>
            ))}
          </div>
          <div className="flex-1 flex items-center px-4"
            style={{ borderLeft: '1px solid rgba(240,240,250,0.1)' }}
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="RECHERCHER"
              className="field"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                fontFamily: 'var(--font-heading)',
                textTransform: 'uppercase',
                padding: '0.5rem 0',
              }}
            />
          </div>
        </div>

        {/* Table */}
        <div className="mt-0">
          <FormationTable
            formations={filtered}
            onView={(id) => setSelectedId(id)}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        </div>
      </div>

      <FormationModal
        formation={selectedFormation}
        onClose={() => setSelectedId(null)}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  )
}
