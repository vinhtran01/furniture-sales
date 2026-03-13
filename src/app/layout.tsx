import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CartDrawer } from '@/components/CartDrawer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s | Nội Thất Gỗ Việt',
    default: 'Nội Thất Gỗ Việt - Tinh Hoa Gỗ Việt',
  },
  description: 'Chuyên cung cấp nội thất gỗ tự nhiên cao cấp, thiết kế đẳng cấp cho không gian sống của bạn.',
  keywords: ['nội thất', 'đồ gỗ', 'gỗ tự nhiên', 'scandinavian', 'nội thất cao cấp', 'bàn ghế gỗ', 'giường gỗ'],
  openGraph: {
    title: 'Nội Thất Gỗ Việt - Tinh Hoa Gỗ Việt',
    description: 'Chuyên cung cấp nội thất gỗ tự nhiên cao cấp, thiết kế đẳng cấp cho không gian sống của bạn.',
    url: 'https://noithatgoviet.vn',
    siteName: 'Nội Thất Gỗ Việt',
    locale: 'vi_VN',
    type: 'website',
  },
}

import { getSession } from '@/lib/auth'

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const user = await getSession()

  return (
    <html lang="vi" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col selection:bg-(--primary-light) selection:text-white">
        <Navbar user={user as any} />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  )
}
