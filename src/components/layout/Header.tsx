'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/formations',  label: 'Formations' },
  { href: '/a-propos',    label: 'À propos' },
  { href: '/#impact',     label: 'Impact' },
  { href: '/actualites',  label: 'Actualités' },
  { href: '/evenements',  label: 'Événements' },
]

export default function Header() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Fermer le menu à chaque changement de page
  useEffect(() => { setMobileOpen(false) }, [pathname])

  const headerBg = scrolled
    ? 'rgba(0,0,0,0.92)'
    : mobileOpen ? 'rgba(0,0,0,0.98)' : 'transparent'

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        background: headerBg,
        borderBottom: scrolled || mobileOpen ? '1px solid rgba(240,240,250,0.07)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
      }}
    >
      <div className="section-inner px-6 md:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="w-7 h-7 flex items-center justify-center text-black text-xs font-bold" style={{ background: '#F97316' }}>
            AS
          </div>
          <span className="heading text-sm" style={{ color: 'rgba(240,240,250,0.9)', letterSpacing: '0.12em' }}>
            African Skills
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href.split('#')[0]) && link.href !== '/#impact')
            return (
              <Link
                key={link.href}
                href={link.href}
                className="label transition-all duration-200"
                style={{
                  color: active ? 'rgba(240,240,250,0.95)' : 'rgba(240,240,250,0.45)',
                  letterSpacing: '0.1em',
                  borderBottom: active ? '1px solid rgba(249,115,22,0.7)' : '1px solid transparent',
                  paddingBottom: '2px',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/soumettre" className="btn py-2 px-5" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
            Soumettre une formation
          </Link>
          <Link href="/financer" className="btn btn-accent py-2 px-5" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
            Financer une formation
          </Link>
        </div>

        {/* Burger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-[6px]"
          aria-label={mobileOpen ? 'Fermer' : 'Menu'}
          aria-expanded={mobileOpen}
        >
          <motion.span initial={{ rotate: 0, y: 0 }} animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25, ease: [0.22,1,0.36,1] }} className="absolute block w-6 h-px origin-center" style={{ background: 'rgba(240,240,250,0.85)' }} />
          <motion.span initial={{ opacity: 1 }} animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.2 }} className="absolute block w-6 h-px origin-center" style={{ background: 'rgba(240,240,250,0.85)' }} />
          <motion.span initial={{ rotate: 0, y: 0 }} animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25, ease: [0.22,1,0.36,1] }} className="absolute block w-6 h-px origin-center" style={{ background: 'rgba(240,240,250,0.85)' }} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
            className="md:hidden overflow-hidden"
            style={{ borderTop: '1px solid rgba(240,240,250,0.07)' }}
          >
            <div className="px-6 py-8 flex flex-col gap-7" style={{ background: 'rgba(0,0,0,0.98)' }}>
              {[...navLinks, { href: '/soumettre', label: 'Soumettre une formation' }].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="heading"
                  style={{ fontSize: '1.5rem', color: 'rgba(240,240,250,0.75)', letterSpacing: '0.05em' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
