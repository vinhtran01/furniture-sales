'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCartStore } from '@/store/cart'
import { createOrder } from '@/actions/orders'
import { formatPrice } from '@/lib/utils'
import { SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShieldCheck, Truck } from 'lucide-react'
import { UserProfile } from '@/types'

interface CheckoutClientProps {
  user?: UserProfile | null
}

export default function CheckoutClient({ user }: CheckoutClientProps) {
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    shippingName: user?.name || '',
    shippingPhone: user?.phone || '',
    shippingEmail: user?.email || '',
    shippingAddress: user?.address || '',
    shippingCity: user?.city || '',
    shippingNote: '',
  })

  const subtotal = total()
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const finalTotal = subtotal + shippingCost

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return

    setLoading(true)
    const orderData = {
      ...formData,
      items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, variant: i.variant })),
      paymentMethod: 'COD', // Currently string
    }

    const res = await createOrder(orderData)
    setLoading(false)

    if (res.success) {
      clearCart()
      router.push(`/checkout/success?orderNumber=${res.data?.orderNumber}`)
    } else {
      alert(res.error || 'Đã có lỗi xảy ra')
    }
  }

  if (items.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-4 text-center">
        <h1 className="text-3xl font-serif font-bold text-gray-900">Giỏ hàng trống</h1>
        <p className="text-gray-500">Vui lòng thêm sản phẩm vào giỏ trước khi thanh toán.</p>
        <Button onClick={() => router.push('/products')} size="lg" className="mt-4">Tiếp tục mua sắm</Button>
      </div>
    )
  }

  return (
    <div className="bg-background min-h-screen py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

          {/* Form */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Thông Tin Giao Hàng</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 relative">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Họ và tên</label>
                  <Input name="shippingName" value={formData.shippingName} onChange={handleInputChange} required className="h-12 border-gray-200 shadow-sm" />
                </div>
                <div className="col-span-1">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Số điện thoại</label>
                  <Input type="tel" name="shippingPhone" value={formData.shippingPhone} onChange={handleInputChange} required className="h-12 border-gray-200 shadow-sm" />
                </div>
                <div className="col-span-1">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                  <Input type="email" name="shippingEmail" value={formData.shippingEmail} onChange={handleInputChange} required className="h-12 border-gray-200 shadow-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Tỉnh/Thành phố</label>
                  <Input name="shippingCity" value={formData.shippingCity} onChange={handleInputChange} required className="h-12 border-gray-200 shadow-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Địa chỉ chi tiết</label>
                  <Input name="shippingAddress" value={formData.shippingAddress} onChange={handleInputChange} required className="h-12 border-gray-200 shadow-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Ghi chú đơn hàng (Tùy chọn)</label>
                  <textarea
                    name="shippingNote"
                    value={formData.shippingNote}
                    onChange={handleInputChange}
                    rows={4}
                    className="flex w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
                  />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  Phương thức thanh toán
                </h3>
                <div className="flex items-center gap-3 p-4 border border-primary bg-(--wood-50) rounded-lg">
                  <input type="radio" id="cod" name="paymentMethod" value="COD" checked readOnly className="h-4 w-4 text-primary" />
                  <label htmlFor="cod" className="font-medium text-(--primary-dark)">
                    Thanh toán khi nhận hàng (COD)
                  </label>
                </div>
              </div>

              <Button type="submit" disabled={loading} size="lg" className="w-full h-14 text-lg mt-8 shadow-xl shadow-primary/20">
                {loading ? 'Đang Xử Lý...' : 'Đặt Hàng Ngay'}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:pl-12 lg:border-l border-gray-100 sticky top-32 self-start">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">Tóm Tắt Đơn Hàng</h2>
            
            <ul className="mb-8 space-y-6">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variant || 'default'}`} className="flex items-center">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-(--wood-50)">
                    <Image src={item.image || '/placeholder.png'} alt={item.name} fill className="object-cover" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-500 text-xs text-white">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</h3>
                    {item.variant && <p className="text-xs text-gray-500 mt-1">{item.variant}</p>}
                    <p className="text-sm font-medium text-gray-900 mt-2">{formatPrice(item.price)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <p>Tạm tính</p>
                <p>{formatPrice(subtotal)}</p>
              </div>
              <div className="flex items-center justify-between text-sm font-medium text-green-600">
                <p className="flex items-center gap-1"><Truck className="h-4 w-4"/> Phí vận chuyển</p>
                <p>{shippingCost === 0 ? 'Miễn phí' : formatPrice(shippingCost)}</p>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between items-end">
                <p className="text-base font-bold text-gray-900">Tổng Vận Thu</p>
                <p className="text-2xl font-bold text-primary">{formatPrice(finalTotal)}</p>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 text-blue-800 p-4 rounded-lg flex items-start gap-3 text-sm">
              <ShieldCheck className="h-5 w-5 shrink-0" />
              <p>Mọi thông tin cá nhân của bạn đều được mã hóa bằng giao thức SSL và bảo mật theo chuẩn an toàn quốc tế.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
