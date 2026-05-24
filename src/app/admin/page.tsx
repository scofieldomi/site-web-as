import type { Metadata } from 'next'
import AdminDashboard from '@/components/admin/AdminDashboard'

export const metadata: Metadata = {
  title: 'Admin — African Skills',
  description: 'Dashboard de gestion des formations soumises.',
}

export default function AdminPage() {
  return <AdminDashboard />
}











