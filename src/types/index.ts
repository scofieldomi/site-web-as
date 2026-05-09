export type FormationStatus = 'pending' | 'approved' | 'rejected'

export interface Formation {
  id: string
  title: string
  category: string
  description: string
  duration: string
  level: 'Débutant' | 'Intermédiaire' | 'Avancé'
  participants: number
  icon: string
  focalPoint: string
  email: string
  country: string
  date: string
  status: FormationStatus
  submittedAt: string
}

export interface Session {
  id: string
  startDate: string
  endDate: string
  city: string
  location: string
  spots: number
  spotsLeft: number
}

export interface Module {
  title: string
  topics: string[]
}

export interface CatalogFormation {
  id: string
  slug: string
  title: string
  icon: string
  description: string
  tag: string
  // Détail
  longDescription: string
  objectives: string[]
  audience: string
  duration: string
  level: string
  format: string
  modules: Module[]
  sessions: Session[]
}

export interface Partner {
  id: string
  name: string
  initials: string
  color: string
}

export interface Stat {
  id: string
  label: string
  value: number
  suffix: string
  icon: string
}

export interface Country {
  code: string
  name: string
}

export interface MapMarker {
  name: string
  slug: string
  coordinates: [number, number]
  count: number
  trained: number
}

export interface CityFormationRecord {
  id: string
  title: string
  category: string
  date: string
  duration: string
  participants: number
  focalPoint: string
  description: string
  images: string[]
}
