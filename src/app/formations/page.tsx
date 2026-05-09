import type { Metadata } from 'next'
import FormationsClient from '@/components/formations/FormationsClient'

export const metadata: Metadata = {
  title: 'Formations — African Skills',
  description: 'Découvrez toutes nos formations tech : initiation numérique, IA, marketing digital, développement web et cybersécurité.',
}

export default function FormationsPage() {
  return <FormationsClient />
}
