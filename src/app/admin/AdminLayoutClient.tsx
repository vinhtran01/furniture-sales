'use client'

import Link from 'next/link'
import { LayoutDashboard, ShoppingBag, Users, FolderTree, LogOut, ArrowLeft, Package } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { logoutUser } from '@/actions/auth'

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isLoginPage = pathname === '/admin/login'

  if (isLoginPage) {
    return <>{children}</>
  }

  const handleLogout = async () => {
    await logoutUser()
    window.location.href = '/admin/login'
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-gray-900 text-gray-300 flex-shrink-0 fixed inset-y-0 left-0 z-50 overflow-y-auto">
        <div className="p-6 border-b border-gray-800 flex flex-col gap-6">
          {/* Back to Home */}
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-white transition-colors uppercase tracking-widest">
            <ArrowLeft className="h-4 w-4" /> Về cửa hàng
          </Link>
          <div className="font-serif text-2xl font-bold tracking-tight text-white block">
            Gỗ Việt <span className="text-amber-500">Admin</span>
          </div>
        </div>
        
        <nav className="p-4 space-y-1 mt-4">
          <Link href="/admin" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${pathname === '/admin' ? 'bg-gray-800 text-white' : 'hover:bg-gray-800/50 hover:text-white'}`}>
            <LayoutDashboard className={`h-5 w-5 ${pathname === '/admin' ? 'text-amber-500' : 'text-gray-400'}`} /> Tổng Quan
          </Link>
          <Link href="/admin/orders" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${pathname.startsWith('/admin/orders') ? 'bg-gray-800 text-white' : 'hover:bg-gray-800/50 hover:text-white'}`}>
            <ShoppingBag className={`h-5 w-5 ${pathname.startsWith('/admin/orders') ? 'text-amber-500' : 'text-gray-400'}`} /> Đơn Hàng
          </Link>
          <Link href="/admin/products" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${pathname.startsWith('/admin/products') ? 'bg-gray-800 text-white' : 'hover:bg-gray-800/50 hover:text-white'}`}>
            <Package className={`h-5 w-5 ${pathname.startsWith('/admin/products') ? 'text-amber-500' : 'text-gray-400'}`} /> Sản Phẩm
          </Link>
          <Link href="/admin/categories" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${pathname.startsWith('/admin/categories') ? 'bg-gray-800 text-white' : 'hover:bg-gray-800/50 hover:text-white'}`}>
            <FolderTree className={`h-5 w-5 ${pathname.startsWith('/admin/categories') ? 'text-amber-500' : 'text-gray-400'}`} /> Danh Mục
          </Link>
          <Link href="/admin/customers" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${pathname.startsWith('/admin/customers') ? 'bg-gray-800 text-white' : 'hover:bg-gray-800/50 hover:text-white'}`}>
            <Users className={`h-5 w-5 ${pathname.startsWith('/admin/customers') ? 'text-amber-500' : 'text-gray-400'}`} /> Khách Hàng
          </Link>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 font-medium transition-colors text-left"
          >
            <LogOut className="h-5 w-5" /> Đăng Xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  )
}
