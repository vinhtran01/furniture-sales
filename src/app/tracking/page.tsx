'use client'

import { useState } from 'react'
import { getOrderByNumber } from '@/actions/orders'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Package, MapPin, Phone, Mail, Clock, CheckCircle2, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function TrackingPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!orderNumber) return

    setLoading(true)
    setError(null)
    setOrder(null)

    const res = await getOrderByNumber(orderNumber.toUpperCase().trim())
    setLoading(false)

    if (res.success) {
      setOrder(res.data)
    } else {
      setError(res.error || 'Không tìm thấy đơn hàng')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-700'
      case 'CONFIRMED': return 'bg-blue-100 text-blue-700'
      case 'SHIPPED': return 'bg-purple-100 text-purple-700'
      case 'DELIVERED': return 'bg-green-100 text-green-700'
      case 'CANCELLED': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Chờ xử lý'
      case 'CONFIRMED': return 'Đã xác nhận'
      case 'PROCESSING': return 'Đang xử lý'
      case 'SHIPPED': return 'Đang giao hàng'
      case 'DELIVERED': return 'Đã giao hàng'
      case 'CANCELLED': return 'Đã hủy'
      default: return status
    }
  }

  return (
    <div className="bg-gray-50/50 min-h-screen pt-32 pb-20">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Theo Dõi Đơn Hàng</h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            Nhập mã đơn hàng của bạn (ví được gửi qua email hoặc hiển thị khi đặt hàng) để kiểm tra tình trạng vận chuyển.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input 
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Nhập mã đơn hàng (VD: DH123456)" 
                className="pl-12 h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white transition-all text-lg font-medium"
              />
            </div>
            <Button type="submit" disabled={loading} className="h-14 px-8 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white font-bold gap-2">
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="h-5 w-5" />
                  Tra cứu
                </>
              )}
            </Button>
          </form>
          {error && <p className="mt-4 text-red-600 text-sm font-medium px-4">{error}</p>}
        </div>

        {/* Result */}
        {order && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Core Info */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-gray-900">Chi tiết đơn hàng {order.orderNumber}</h2>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                    <Clock className="h-4 w-4" /> 
                    Ngày đặt: {new Date(order.createdAt).toLocaleDateString('vi-VN', { 
                      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold text-sm ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Shipping info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Thông tin nhận hàng</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-gray-900">{order.shippingName}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                          <Phone className="h-3.5 w-3.5" /> {order.shippingPhone}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                          <Mail className="h-3.5 w-3.5" /> {order.shippingEmail}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 pt-2">
                      <MapPin className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {order.shippingAddress}, {order.shippingCity}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tracking Timeline (Simplified) */}
                <div className="space-y-4">
                   <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Trạng thái vận chuyển</h3>
                   <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                      <div className="relative">
                        <div className={`absolute -left-8 h-6 w-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${order.status !== 'CANCELLED' ? 'bg-amber-600' : 'bg-red-600'}`}>
                          <Package className="h-3 w-3 text-white" />
                        </div>
                        <p className="font-bold text-gray-900">Đơn hàng đã được đặt</p>
                        <p className="text-xs text-gray-500">Hệ thống đã ghi nhận đơn hàng của bạn.</p>
                      </div>
                      
                      {order.status !== 'PENDING' && order.status !== 'CANCELLED' && (
                        <div className="relative">
                          <div className="absolute -left-8 h-6 w-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center bg-amber-600">
                            <CheckCircle2 className="h-3 w-3 text-white" />
                          </div>
                          <p className="font-bold text-gray-900">Đã xác nhận thông tin</p>
                          <p className="text-xs text-gray-500">Sản phẩm đang được chuẩn bị để đóng gói.</p>
                        </div>
                      )}

                      {order.status === 'DELIVERED' && (
                        <div className="relative">
                          <div className="absolute -left-8 h-6 w-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center bg-green-600">
                            <CheckCircle2 className="h-3 w-3 text-white" />
                          </div>
                          <p className="font-bold text-gray-900">Giao hàng thành công</p>
                          <p className="text-xs text-gray-500">Đơn hàng đã được giao tới địa chỉ của bạn.</p>
                        </div>
                      )}
                   </div>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-50 bg-gray-50/30">
                <h3 className="font-bold font-serif">Sản phẩm trong đơn</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {order.items.map((item: any) => (
                  <div key={item.id} className="p-6 flex items-center gap-6">
                    <div className="relative h-20 w-20 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
                      <Image 
                        src={item.product?.images?.[0]?.url || '/placeholder.png'} 
                        alt={item.product?.name || 'Sản phẩm'} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{item.product?.name}</p>
                      {item.variant && <p className="text-sm text-gray-500 mt-0.5">Phân loại: {item.variant}</p>}
                      <p className="text-sm font-medium text-gray-500 mt-1">Số lượng: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{formatPrice(item.price)} / sản phẩm</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-gray-50/50 p-8 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <p>Tạm tính</p>
                  <p>{formatPrice(order.subtotal)}</p>
                </div>
                <div className="flex justify-between text-sm text-gray-600 font-medium">
                  <p>Phí vận chuyển</p>
                  <p>{order.shippingCost === 0 ? 'Miễn phí' : formatPrice(order.shippingCost)}</p>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600 font-medium">
                    <p>Giảm giá</p>
                    <p>-{formatPrice(order.discount)}</p>
                  </div>
                )}
                <div className="flex justify-between items-end pt-4 border-t border-gray-100">
                  <p className="font-bold text-gray-900 uppercase tracking-widest text-xs">Tổng cộng thanh toán</p>
                  <p className="text-2xl font-bold text-amber-600 leading-none">{formatPrice(order.total)}</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
               <Button onClick={() => window.print()} variant="outline" className="rounded-xl border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-900">
                 In thông tin đơn hàng
               </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
