import { Search, Mail, Phone, Edit, Settings } from 'lucide-react'
import { formatDate, formatPrice } from '@/lib/utils'

export default function AdminCustomersPage() {
  const customers = [
    { id: '1', name: 'Nguyễn Văn A', email: 'vana@example.com', phone: '0987654321', ordersRun: 5, lifetimeRevenue: 45000000, joinDate: new Date('2025-01-10') },
    { id: '2', name: 'Trần Thị B', email: 'tranb@example.com', phone: '0901234567', ordersRun: 1, lifetimeRevenue: 12500000, joinDate: new Date('2026-02-15') },
    { id: '3', name: 'Lê Hoàng C', email: 'lehc@example.com', phone: '0933445566', ordersRun: 12, lifetimeRevenue: 128000000, joinDate: new Date('2024-11-20') },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Khách Hàng</h1>
          <p className="text-gray-500">Quản lý tài khoản khách hàng và lịch sử mua hàng.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-8">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm tên, email, số điện thoại..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-gray-700 uppercase font-semibold border-b border-gray-100 text-xs">
              <tr>
                <th className="px-6 py-4">Khách Hàng</th>
                <th className="px-6 py-4">Liên Hệ</th>
                <th className="px-6 py-4">Số Đơn</th>
                <th className="px-6 py-4">Tổng Chi Tiêu</th>
                <th className="px-6 py-4">Ngày Tham Gia</th>
                <th className="px-6 py-4 text-right">Quản lý</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((cust) => (
                <tr key={cust.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">
                        {cust.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-900">{cust.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-gray-600"><Mail className="h-3.5 w-3.5 text-gray-400"/> {cust.email}</div>
                      <div className="flex items-center gap-2 text-gray-600"><Phone className="h-3.5 w-3.5 text-gray-400"/> {cust.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs">
                      {cust.ordersRun} đơn
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    {formatPrice(cust.lifetimeRevenue)}
                  </td>
                  <td className="px-6 py-4">
                    {formatDate(cust.joinDate)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                      <Settings className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
