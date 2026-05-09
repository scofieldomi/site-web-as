import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { catalogFormations } from '@/data/mock'
import FormationDetail from '@/components/formations/FormationDetail'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return catalogFormations.map((f) => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const f = catalogFormations.find((f) => f.slug === slug)
  if (!f) return {}
  return {
    title: `${f.title} — African Skills`,
    description: f.description,
  }
}

export default async function FormationPage({ params }: Props) {
  const { slug } = await params
  const formation = catalogFormations.find((f) => f.slug === slug)
  if (!formation) notFound()
  return <FormationDetail formation={formation} />
}
