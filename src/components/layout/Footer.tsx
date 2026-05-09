'use client'

import Link from 'next/link'

const links = [
  { href: '#formations', label: 'Formations' },
  { href: '#impact', label: 'Impact' },
  { href: '#partenaires', label: 'Partenaires' },
  { href: '/soumettre', label: 'Soumettre' },
  { href: '/admin', label: 'Admin' },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(240,240,250,0.08)', background: '#000' }}>
      <div className="section-inner px-6 md:px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 flex items-center justify-center text-black text-xs font-bold flex-shrink-0"
              style={{ background: '#F97316' }}
            >
              AS
            </div>
            <span className="heading text-sm" style={{ letterSpacing: '0.12em', color: 'rgba(240,240,250,0.6)' }}>
              African Skills
            </span>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="label transition-colors duration-200"
                style={{ color: 'rgba(240,240,250,0.35)' }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'rgba(240,240,250,0.8)' }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(240,240,250,0.35)' }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="label" style={{ color: 'rgba(240,240,250,0.25)', letterSpacing: '0.08em' }}>
            © 2025 African Skills
          </p>
        </div>
      </div>
    </footer>
  )
}
