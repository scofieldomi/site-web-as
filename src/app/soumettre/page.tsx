import type { Metadata } from 'next'
import SoumettreForm from '@/components/soumettre/SoumettreForm'

export const metadata: Metadata = {
  title: 'Soumettre une formation — African Skills',
  description: 'Partagez votre action de formation en Afrique.',
}

export default function SoumettreePage() {
  return (
    <div style={{ background: '#000', minHeight: '100svh', paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-inner px-6 md:px-10">
        <p className="label mb-5">Partenaires</p>
        <h1
          className="heading mb-4"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'rgba(240,240,250,1)', maxWidth: '700px' }}
        >
          Soumettre une formation
        </h1>
        <p
          className="text-sm leading-relaxed mb-20"
          style={{ color: 'rgba(240,240,250,0.4)', fontFamily: 'var(--font-body)', maxWidth: '480px' }}
        >
          Vous avez organisé une formation tech en Afrique ? Partagez-la. Elle apparaîtra sur la carte après validation.
        </p>
        <div className="divider mb-16" />
        <SoumettreForm />
      </div>
    </div>
  )
}
