import { formatPrice, formatDate } from '@/lib/utils'
import { Search, Filter, Eye, Copy, CheckCircle2 } from 'lucide-react'

export default function AdminOrdersPage() {
  const orders = [
    { id: '1', orderNumber: '#ORD-20260312-004', customer: 'Nguyễn Văn A', email: 'vana@example.com', total: 4500000, status: 'PENDING', date: new Date('2026-03-12T10:30:00Z') },
    { id: '2', orderNumber: '#ORD-20260311-089', customer: 'Trần Thị B', email: 'tranb@example.com', total: 24500000, status: 'PROCESSING', date: new Date('2026-03-11T14:45:00Z') },
    { id: '3', orderNumber: '#ORD-20260310-102', customer: 'Lê Hoàng C', email: 'lehc@example.com', total: 6800000, status: 'DELIVERED', date: new Date('2026-03-10T09:15:00Z') },
    { id: '4', orderNumber: '#ORD-20260309-005', customer: 'Phạm D', email: 'phamd@ex.com', total: 1200000, status: 'CANCELLED', date: new Date('2026-03-09T16:20:00Z') },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Đơn Hàng</h1>
          <p className="text-gray-500">Xem và cập nhật trạng thái các đơn hàng từ khách.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-8">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50 flex-wrap gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Mã đơn, Tên khách, Email..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white hover:bg-gray-50 text-gray-700 font-medium transition-colors">
              <Filter className="h-4 w-4 text-gray-400" /> Trạng Thái
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white hover:bg-gray-50 text-gray-700 font-medium transition-colors">
              Tháng Này
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-gray-700 uppercase font-semibold border-b border-gray-100 text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Mã Đơn</th>
                <th className="px-6 py-4">Khách Hàng</th>
                <th className="px-6 py-4">Ngày Đặt</th>
                <th className="px-6 py-4">Trạng Thái</th>
                <th className="px-6 py-4 text-right">Tổng Tiền</th>
                <th className="px-6 py-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900 group-hover:text-amber-600 transition-colors cursor-pointer">
                        {order.orderNumber}
                      </span>
                      <Copy className="h-3.5 w-3.5 text-gray-300 hover:text-gray-600 cursor-pointer" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{order.customer}</span>
                      <span className="text-xs text-gray-400">{order.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {formatDate(order.date)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${
                      order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                      order.status === 'PROCESSING' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {order.status === 'DELIVERED' && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {order.status === 'PENDING' ? 'Chờ duyệt' : 
                       order.status === 'PROCESSING' ? 'Đang xử lý' :
                       order.status === 'DELIVERED' ? 'Hoàn thành' : 'Đã hủy'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-gray-900">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center justify-center p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Xem chi tiết">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500 gap-4">
          <span>Hiển thị <span className="font-medium text-gray-900">1</span> đến <span className="font-medium text-gray-900">4</span> trong <span className="font-medium text-gray-900">156</span> đơn hàng</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 bg-white font-medium text-gray-700 disabled:opacity-50">Trước</button>
            <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 bg-white font-medium text-gray-700">Tiếp</button>
          </div>
        </div>
      </div>
    </div>
  )
}
