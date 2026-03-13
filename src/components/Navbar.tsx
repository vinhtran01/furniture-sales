'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, User, Search, Menu, X, LayoutDashboard, LogOut, Package, UserCircle } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { usePathname } from 'next/navigation'
import { logoutUser } from '@/actions/auth'

import { UserProfile } from '@/types'

interface NavbarProps {
  user?: UserProfile | null
}

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isExcludedPage = pathname?.startsWith('/admin') || pathname === '/login' || pathname === '/register'

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  
  // Handle Hydration cleanly
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const itemCount = useCartStore((state) => state.items.reduce((acc, item) => acc + item.quantity, 0))
  const toggleCart = useCartStore((state) => state.toggleCart)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    await logoutUser()
    window.location.reload()
  }

  if (isExcludedPage) return null

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${
      isScrolled || !isHome 
        ? 'bg-white shadow-sm py-4 border-gray-100' 
        : 'bg-transparent py-6 border-white/10'
    }`}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="lg:hidden p-2 -ml-2 rounded-md text-gray-900"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Nội Thất <span className="text-amber-600">Gỗ Việt</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center justify-center gap-10 flex-1 px-8">
            <Link href="/" className="text-sm font-semibold tracking-widest uppercase hover:text-amber-600 transition-colors text-gray-800">Trang Chủ</Link>
            <Link href="/products" className="text-sm font-semibold tracking-widest uppercase hover:text-amber-600 transition-colors text-gray-800">Sản Phẩm</Link>
            <Link href="/categories" className="text-sm font-semibold tracking-widest uppercase hover:text-amber-600 transition-colors text-gray-800">Danh Mục</Link>
            <Link href="/tracking" className="text-sm font-semibold tracking-widest uppercase hover:text-amber-600 transition-colors text-gray-800">Theo Dõi Đơn</Link>
            <Link href="/about" className="text-sm font-semibold tracking-widest uppercase hover:text-amber-600 transition-colors text-gray-800">Câu Chuyện</Link>
          </nav>

          {/* Icons Context */}
          <div className="flex items-center justify-end gap-2 sm:gap-5 shrink-0">
            <form action="/search" className="hidden sm:flex relative items-center group">
              <Input 
                name="q"
                type="text" 
                placeholder="Tìm sản phẩm..." 
                className="w-0 group-hover:w-48 focus:w-48 h-10 pl-10 bg-gray-50/50 border-gray-100 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 text-xs font-medium"
              />
              <button type="submit" className="p-2 absolute left-0 hover:text-amber-600 transition-colors text-gray-800">
                <Search className="h-5 w-5" />
              </button>
            </form>

            {/* User Menu */}
            <div className="relative">
              {user ? (
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors border border-gray-100"
                >
                  <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-sm">
                    {user.name?.[0].toUpperCase() || 'U'}
                  </div>
                  <span className="hidden md:block text-sm font-medium text-gray-700 pr-2">{user.name}</span>
                </button>
              ) : (
                <Link href="/login" className="p-2 hover:text-amber-600 transition-colors text-gray-800">
                  <User className="h-5 w-5" />
                </Link>
              )}

              {/* User Dropdown */}
              {isUserMenuOpen && user && (
                <>
                  <div className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setIsUserMenuOpen(false)} />
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-110 animate-in fade-in zoom-in duration-200">
                    <div className="px-4 py-3 border-b border-gray-50 mb-1">
                      <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    
                    {user.role === 'ADMIN' && (
                      <Link 
                        href="/admin" 
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                      >
                        <LayoutDashboard className="h-4 w-4" /> Trang Quản Trị
                      </Link>
                    )}
                    
                    <Link 
                      href="/account" 
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <UserCircle className="h-4 w-4" /> Hồ Sơ Của Tôi
                    </Link>
                    
                    <Link 
                      href="/account/orders" 
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Package className="h-4 w-4" /> Đơn Hàng Đã Đặt
                    </Link>
                    
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors mt-1 border-t border-gray-50 pt-3"
                    >
                      <LogOut className="h-4 w-4" /> Đăng Xuất
                    </button>
                  </div>
                </>
              )}
            </div>

            <button onClick={toggleCart} className="p-2 relative flex items-center hover:text-amber-600 transition-colors text-gray-800">
              <ShoppingCart className="h-6 w-6" />
              {mounted && itemCount > 0 && (
                <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white transform translate-x-1 -translate-y-1">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Dropdown */}
      <div
        className={`fixed inset-y-0 right-0 z-110 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out sm:max-w-md lg:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <span className="font-serif text-xl font-bold">Menu</span>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 rounded-full hover:bg-gray-100">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="px-4 pt-2 pb-6 flex flex-col space-y-2">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 rounded-xl">Trang Chủ</Link>
          <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 rounded-xl">Sản Phẩm</Link>
          <Link href="/categories" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 rounded-xl">Danh Mục</Link>
          <Link href="/tracking" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 rounded-xl">Theo Dõi Đơn Hàng</Link>
          
          <div className="border-t border-gray-100 my-2 pt-2">
            {user ? (
              <>
                <div className="px-4 py-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold">
                    {user.name?.[0].toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                {user.role === 'ADMIN' && (
                  <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-sm font-semibold text-amber-700 bg-amber-50 rounded-xl flex items-center gap-2">
                    <LayoutDashboard className="h-5 w-5" /> Trang Quản Trị
                  </Link>
                )}
                <Link href="/account" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 rounded-xl flex items-center gap-2">
                  <UserCircle className="h-5 w-5" /> Hồ Sơ Của Tôi
                </Link>
                <button onClick={handleLogout} className="px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-2 w-full text-left">
                  <LogOut className="h-5 w-5" /> Đăng Xuất
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3 px-4">
                <Button asChild variant="outline" className="rounded-xl h-12">
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Đăng Nhập</Link>
                </Button>
                <Button asChild className="rounded-xl h-12 bg-amber-600 hover:bg-amber-700">
                  <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>Đăng Ký</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
