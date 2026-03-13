import { prisma } from '@/lib/prisma'
import { formatPrice } from '@/lib/utils'
import { ArrowUpRight, ArrowDownRight, Users, ShoppingBag, CreditCard, Activity } from 'lucide-react'

export default async function AdminDashboard() {
  // Aggregate statistics - In real-world, we'd query last 30 days vs previous 30 days
  const stats = {
    revenue: 145000000,
    orders: 45,
    customers: 120,
    activeNow: 12,
  }

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Tổng Quan Báo Cáo</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Metric Cards */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500 mb-1">Doanh thu (Tháng)</span>
              <span className="text-2xl font-bold text-gray-900">{formatPrice(stats.revenue)}</span>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <CreditCard className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-sm">
            <span className="flex items-center text-green-600 font-medium"><ArrowUpRight className="h-4 w-4 mr-1"/> +12.5%</span>
            <span className="text-gray-400">so với tháng trước</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500 mb-1">Đơn hàng mới</span>
              <span className="text-2xl font-bold text-gray-900">{stats.orders}</span>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <ShoppingBag className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-sm">
            <span className="flex items-center text-green-600 font-medium"><ArrowUpRight className="h-4 w-4 mr-1"/> +4.1%</span>
            <span className="text-gray-400">so với tháng trước</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500 mb-1">Khách hàng</span>
              <span className="text-2xl font-bold text-gray-900">{stats.customers}</span>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-sm">
            <span className="flex items-center text-red-500 font-medium"><ArrowDownRight className="h-4 w-4 mr-1"/> -2.1%</span>
            <span className="text-gray-400">so với tháng trước</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500 mb-1">Đang truy cập</span>
              <span className="text-2xl font-bold text-gray-900">{stats.activeNow}</span>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-sm">
            <span className="text-emerald-500 font-medium">Cập nhật ngay lúc này</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Placeholder for Analytics Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6 font-serif">Doanh thu theo tuần</h3>
          <div className="h-72 w-full flex items-end justify-between gap-4">
            {/* CSS Bar Chart Simulation */}
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                <div className="w-full bg-amber-100 group-hover:bg-amber-200 transition-colors rounded-t-xl overflow-hidden relative" style={{ height: `${Math.max(20, Math.random() * 100)}%` }}>
                  <div className="absolute inset-x-0 bottom-0 bg-amber-500 group-hover:bg-amber-600 transition-colors" style={{ height: `${Math.random() * 100}%` }}></div>
                </div>
                <span className="text-xs text-gray-400 font-medium">T{i+2}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders List placeholder */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 font-serif">Đơn hàng mới</h3>
            <button className="text-sm text-amber-600 font-semibold hover:text-amber-700">Xem tất cả</button>
          </div>
          
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold text-gray-500">
                    O{(1023 + i).toString().substring(0, 4)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Khách hàng {i+1}</p>
                    <p className="text-xs text-gray-500">2 sản phẩm</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 text-sm">{formatPrice(12500000 - i * 500000)}</p>
                  <p className="text-xs text-amber-600 font-medium mt-0.5">Đang xử lý</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
