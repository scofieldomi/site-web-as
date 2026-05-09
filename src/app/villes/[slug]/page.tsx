import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { mapMarkers, cityFormations } from '@/data/mock'
import CityDetail from '@/components/carte/CityDetail'

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return mapMarkers.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const marker = mapMarkers.find((m) => m.slug === slug)
  if (!marker) return {}
  return {
    title: `Formations à ${marker.name} — African Skills`,
    description: `${marker.count} formations réalisées à ${marker.name} — ${marker.trained} personnes formées.`,
  }
}

export default async function VillePage({ params }: Props) {
  const { slug } = await params
  const marker = mapMarkers.find((m) => m.slug === slug)
  if (!marker) notFound()
  const formations = cityFormations[slug] ?? []
  return <CityDetail marker={marker} formations={formations} />
}
