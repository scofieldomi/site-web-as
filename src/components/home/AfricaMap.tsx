'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { mapMarkers, activeCountryIds } from '@/data/mock'
import type { MapMarker } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'

const GEO_URL = '/africa.geojson'

interface PopupState {
  marker: MapMarker
  x: number   // position relative au conteneur
  y: number
}

interface Props {
  mode?: 'background' | 'hero' | 'standalone'
}

const POPUP_W = 220

export default function AfricaMap({ mode = 'standalone' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [popup, setPopup] = useState<PopupState | null>(null)

  const isBackground = mode === 'background'
  const isHero       = mode === 'hero'

  const countryFill = {
    active:         'rgba(249,115,22,0.28)',
    inactive:       isBackground ? 'rgba(200,200,200,0.15)' : '#d0d0ce',
    strokeActive:   'rgba(249,115,22,0.75)',
    strokeInactive: isBackground ? 'rgba(160,160,160,0.2)' : 'rgba(160,160,160,0.5)',
  }

  const markerR = isBackground ? 2 : isHero ? 3.5 : 4.5

  function handleMarkerClick(
    evt: React.MouseEvent<SVGCircleElement>,
    marker: MapMarker,
  ) {
    if (isBackground) return

    // Si on reclique sur le même point → fermer
    if (popup?.marker.name === marker.name) {
      setPopup(null)
      return
    }

    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return

    let x = evt.clientX - rect.left
    const y = evt.clientY - rect.top

    // Empêcher le débordement horizontal
    if (x + POPUP_W / 2 > rect.width)  x = rect.width  - POPUP_W / 2 - 8
    if (x - POPUP_W / 2 < 0)           x = POPUP_W / 2 + 8

    setPopup({ marker, x, y })
  }

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 380, center: [20, 2] }}
        style={{ width: '100%', height: '100%' }}
      >
        <ZoomableGroup zoom={1} minZoom={0.8} maxZoom={isBackground ? 1 : 3.5}>

          {/* Pays */}
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const iso      = (geo.properties['iso_a3'] as string) || ''
                const isActive = activeCountryIds.includes(iso)
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: {
                        fill:        isActive ? countryFill.active   : countryFill.inactive,
                        stroke:      isActive ? countryFill.strokeActive : countryFill.strokeInactive,
                        strokeWidth: 0.5,
                        outline:     'none',
                        transition:  'fill 0.2s',
                      },
                      hover: {
                        fill:        isActive ? 'rgba(249,115,22,0.42)' : (isBackground ? 'rgba(200,200,200,0.22)' : '#b8b8b6'),
                        stroke:      isActive ? 'rgba(249,115,22,0.9)' : countryFill.strokeInactive,
                        strokeWidth: isActive ? 0.8 : 0.5,
                        outline:     'none',
                      },
                      pressed: { fill: '#F97316', outline: 'none' },
                    }}
                  />
                )
              })
            }
          </Geographies>

          {/* Marqueurs */}
          {mapMarkers.map((marker) => {
            const isSelected = popup?.marker.name === marker.name
            return (
              <Marker key={marker.name} coordinates={marker.coordinates}>
                {/* Pulse rings */}
                {!isBackground && (
                  <>
                    <circle r={markerR * 4.5} fill="none" stroke="rgba(249,115,22,0.2)" strokeWidth={0.8}>
                      <animate attributeName="r"       values={`${markerR * 3};${markerR * 6};${markerR * 3}`} dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle r={markerR * 2.5} fill="rgba(249,115,22,0.10)" />
                  </>
                )}

                {/* Dot cliquable */}
                <circle
                  r={markerR}
                  fill={isSelected ? '#fff' : '#F97316'}
                  stroke={isSelected ? '#F97316' : 'rgba(255,255,255,0.45)'}
                  strokeWidth={isBackground ? 0.8 : 1.5}
                  style={{
                    filter:     `drop-shadow(0 0 ${isBackground ? 2 : 6}px rgba(249,115,22,0.9))`,
                    cursor:     isBackground ? 'default' : 'pointer',
                    transition: 'fill 0.15s, stroke 0.15s',
                  }}
                  onClick={(e: React.MouseEvent<SVGCircleElement>) => handleMarkerClick(e, marker)}
                />
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* ─── Popup positionné sur le point cliqué ─── */}
      <AnimatePresence>
        {!isBackground && popup && (
          <motion.div
            key={popup.marker.name}
            initial={{ opacity: 0, scale: 0.88, y: 6 }}
            animate={{ opacity: 1, scale: 1,    y: 0 }}
            exit={{    opacity: 0, scale: 0.88, y: 6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-30 pointer-events-auto"
            style={{
              width:     POPUP_W,
              left:      popup.x - POPUP_W / 2,
              top:       popup.y - 10,       // juste au-dessus du point
              transform: 'translateY(-100%)',
              background:    'rgba(0,0,0,0.93)',
              border:        '1px solid rgba(249,115,22,0.5)',
              backdropFilter:'blur(10px)',
            }}
          >
            {/* Flèche pointant vers le bas */}
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                bottom:       -6,
                width:        10,
                height:       6,
                background:   'rgba(0,0,0,0.93)',
                clipPath:     'polygon(0 0, 100% 0, 50% 100%)',
                borderLeft:   '1px solid rgba(249,115,22,0.5)',
                borderRight:  '1px solid rgba(249,115,22,0.5)',
                borderBottom: '1px solid rgba(249,115,22,0.5)',
              }}
            />

            {/* En-tête */}
            <div
              className="flex items-center justify-between px-4 py-2.5"
              style={{ borderBottom: '1px solid rgba(249,115,22,0.2)' }}
            >
              <p className="heading" style={{ fontSize: '0.95rem', color: 'rgba(240,240,250,0.95)', letterSpacing: '0.06em' }}>
                {popup.marker.name}
              </p>
              <button
                onClick={() => setPopup(null)}
                style={{ color: 'rgba(240,240,250,0.35)', fontSize: '0.9rem', lineHeight: 1, cursor: 'pointer', background: 'none', border: 'none' }}
              >
                ✕
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2">
              <div className="px-4 py-3" style={{ borderRight: '1px solid rgba(249,115,22,0.15)' }}>
                <p className="heading" style={{ fontSize: '1.5rem', color: '#F97316', letterSpacing: '0.01em' }}>
                  {popup.marker.count}
                </p>
                <p className="label" style={{ color: 'rgba(240,240,250,0.4)', fontSize: '0.55rem', lineHeight: 1.4 }}>
                  Formations<br />réalisées
                </p>
              </div>
              <div className="px-4 py-3">
                <p className="heading" style={{ fontSize: '1.5rem', color: '#F97316', letterSpacing: '0.01em' }}>
                  {popup.marker.trained.toLocaleString('fr-FR')}
                </p>
                <p className="label" style={{ color: 'rgba(240,240,250,0.4)', fontSize: '0.55rem', lineHeight: 1.4 }}>
                  Personnes<br />formées
                </p>
              </div>
            </div>

            {/* Lien vers la page détail */}
            <Link
              href={`/villes/${popup.marker.slug}`}
              className="flex items-center justify-between px-4 py-3 group"
              style={{ borderTop: '1px solid rgba(249,115,22,0.15)', background: 'rgba(249,115,22,0.04)' }}
            >
              <span className="label group-hover:text-white transition-colors" style={{ color: 'rgba(240,240,250,0.5)', fontSize: '0.58rem', letterSpacing: '0.1em' }}>
                Voir les formations réalisées
              </span>
              <span style={{ color: '#F97316', fontSize: '0.75rem', transition: 'transform 0.15s' }} className="group-hover:translate-x-0.5">→</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint initial */}
      {!isBackground && !popup && (
        <div className="absolute pointer-events-none" style={{ bottom: '1rem', left: '1rem' }}>
          <p className="label" style={{ color: 'rgba(240,240,250,0.18)', fontSize: '0.55rem' }}>
            Cliquer sur un point pour les statistiques
          </p>
        </div>
      )}
    </div>
  )
}
