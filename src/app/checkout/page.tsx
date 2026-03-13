import { getSession } from '@/lib/auth'
import CheckoutClient from './CheckoutClient'

export default async function CheckoutPage() {
  const user = await getSession()
  return <CheckoutClient user={user as any} />
}
