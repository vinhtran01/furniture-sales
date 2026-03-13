'use client'

import Link from 'next/link'
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { usePathname } from 'next/navigation'

export function Footer() {
  const pathname = usePathname()
  const isExcludedPage = pathname?.startsWith('/admin') || pathname === '/login' || pathname === '/register'

  if (isExcludedPage) return null

  return (
    <footer className="bg-[#1C1A17] text-gray-300 pt-20 pb-10 mt-auto">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="font-serif text-3xl font-bold tracking-tight text-white">
              Nội Thất <span className="text-amber-500">Gỗ Việt</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs block">
              {SITE_CONFIG.description} Mang đến vẻ đẹp thanh lịch, tối giản nhưng đậm chất tinh tế cho không gian sống của bạn.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href={SITE_CONFIG.socials.facebook} className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-amber-600 hover:text-white transition-all text-gray-400" target="_blank" rel="noreferrer">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={SITE_CONFIG.socials.instagram} className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-amber-600 hover:text-white transition-all text-gray-400" target="_blank" rel="noreferrer">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={SITE_CONFIG.socials.youtube} className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-amber-600 hover:text-white transition-all text-gray-400" target="_blank" rel="noreferrer">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-white uppercase tracking-wider">Danh Mục</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/categories/phong-khach" className="hover:text-amber-500 transition-colors text-sm">Phòng Khách</Link></li>
              <li><Link href="/categories/phong-ngu" className="hover:text-amber-500 transition-colors text-sm">Phòng Ngủ</Link></li>
              <li><Link href="/categories/phong-an" className="hover:text-amber-500 transition-colors text-sm">Phòng Ăn</Link></li>
              <li><Link href="/categories/phong-lam-viec" className="hover:text-amber-500 transition-colors text-sm">Phòng Làm Việc</Link></li>
              <li><Link href="/categories/do-trang-tri" className="hover:text-amber-500 transition-colors text-sm">Đồ Trang Trí</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-white uppercase tracking-wider">Hỗ Trợ</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/about" className="hover:text-amber-500 transition-colors text-sm">Về Chúng Tôi</Link></li>
              <li><Link href="/shipping" className="hover:text-amber-500 transition-colors text-sm">Chính Sách Giao Hàng</Link></li>
              <li><Link href="/warranty" className="hover:text-amber-500 transition-colors text-sm">Chính Sách Bảo Hành</Link></li>
              <li><Link href="/returns" className="hover:text-amber-500 transition-colors text-sm">Chính Sách Đổi Trả</Link></li>
              <li><Link href="/faq" className="hover:text-amber-500 transition-colors text-sm">Câu Hỏi Thường Gặp (FAQ)</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-semibold text-white uppercase tracking-wider">Liên Hệ</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-sm">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-500 shrink-0" />
                <span className="text-sm">{SITE_CONFIG.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-500 shrink-0" />
                <span className="text-sm">{SITE_CONFIG.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Tất cả các quyền được bảo lưu.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-white transition-colors">Bảo mật</Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-white transition-colors">Điều khoản</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
