import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { formatPrice, formatDate } from '@/lib/utils'
import { Package, User, LogOut, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function AccountPage() {
  const session = await getSession()
  
  // Dummy check if no auth
  if (!session) {
    // For demo purposes, we allow viewing without strict redirect, or we can build a login mask
    // redirect('/login')  
  }

  // Fetch real orders if session exists
  const orders = session ? await prisma.order.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: 'desc' },
  }) : []

  return (
    <div className="bg-gray-50 min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-10">Tài Khoản</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          {/* Sidebar */}
          <div className="col-span-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-32">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-16 w-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-xl font-bold">
                {session?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{session?.name || 'Khách Hàng'}</h3>
                <p className="text-sm text-gray-500">{session?.email || 'Chưa đăng nhập'}</p>
              </div>
            </div>

            <nav className="flex flex-col space-y-2">
              <Link href="/account" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 text-amber-600 font-medium transition-colors">
                <Package className="h-5 w-5" /> Đơn Mua
              </Link>
              <Link href="/account/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                <User className="h-5 w-5" /> Hồ Sơ
              </Link>
              <Link href="/account/wishlist" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                <Heart className="h-5 w-5" /> Yêu Thích
              </Link>
              
              {session?.role === 'ADMIN' && (
                <Link href="/admin" className="flex items-center gap-3 px-4 py-3 mt-4 rounded-xl text-white bg-gray-900 hover:bg-gray-800 font-medium transition-colors border-t border-gray-100">
                  <User className="h-5 w-5" /> Tới Quản Trị
                </Link>
              )}

              <div className="h-px bg-gray-100 my-4" />
              <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 font-medium transition-colors text-left w-full">
                <LogOut className="h-5 w-5" /> Đăng Xuất
              </button>
            </nav>
          </div>

          {/* Main Content - Orders */}
          <div className="col-span-1 lg:col-span-3">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Đơn Hàng Gần Đây</h2>
            
            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                <div className="mx-auto h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <Package className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">Chưa có đơn hàng nào</h3>
                <p className="text-gray-500 mb-8">Trải nghiệm những sản phẩm nội thất Scandinavian tinh tế nhất ngay hôm nay.</p>
                <Button asChild size="lg" className="rounded-xl px-10">
                  <Link href="/products">Tiếp tục mua sắm</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 pb-4 mb-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Mã đơn: <span className="text-amber-600">{order.orderNumber}</span></p>
                        <p className="text-xs text-gray-500 mt-1">Ngày đặt: {formatDate(order.createdAt)}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                          order.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {order.status}
                        </span>
                        <p className="text-lg font-bold text-gray-900 mt-2">{formatPrice(Number(order.total))}</p>
                      </div>
                    </div>
                    {/* Simplified Order Items UI */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Đơn hàng bao gồm Phí vận chuyển và thuế.</span>
                      <Button variant="outline" size="sm" className="rounded-lg h-9">Xem chi tiết</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
