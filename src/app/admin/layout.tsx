import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import AdminLayoutClient from './AdminLayoutClient'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  // If user is logged in but not an ADMIN, kick them out to homepage
  if (session && session.role !== 'ADMIN') {
    redirect('/')
  }

  // If they are not logged in and not on login page, middleware will handle redirect.
  // We can't easily check pathname here without headers, so we rely on middleware for initial redirect.

  return <AdminLayoutClient>{children}</AdminLayoutClient>
}
