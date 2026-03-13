'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Truck, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'

export default function CartPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const { items, removeItem, updateQuantity, totalPrice } = useCartStore()
  
  const subtotal = totalPrice()
  const shipping = subtotal > 10000000 ? 0 : 500000 // Free shipping over 10M
  const total = subtotal + shipping

  if (!mounted) return null

  return (
    <div className="bg-gray-50 min-h-screen pt-24 sm:pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-10 italic">Giỏ Hàng <span className="text-amber-600">Của Bạn</span></h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-xl shadow-gray-200/50">
            <div className="mx-auto h-24 w-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="h-12 w-12 text-gray-300" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Giỏ hàng đang trống</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto font-light text-lg leading-relaxed">
              Vẫn chưa có sản phẩm nào được chọn. Hãy khám phá những thiết kế mới nhất của chúng tôi.
            </p>
            <Button asChild size="lg" className="h-16 px-12 text-lg font-bold rounded-2xl bg-gray-900 hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
              <Link href="/products">Tiếp Tục Mua Sắm</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Items List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-400">
                   <span>Sản Phẩm</span>
                   <span className="hidden sm:block">Thao Tác</span>
                </div>
                <div className="divide-y divide-gray-100 px-6 pb-2">
                  {items.map((item) => (
                    <div key={item.id} className="py-8 flex flex-col sm:flex-row sm:items-center gap-6 group">
                      <div className="relative h-32 w-32 sm:h-28 sm:w-28 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
                        <Image src={item.image || '/placeholder.png'} alt={item.name} fill className="object-cover" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.id}`} className="text-xl font-bold text-gray-900 hover:text-amber-600 transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1 font-medium">{item.variant || 'Mặc định'}</p>
                        <p className="text-amber-600 font-bold mt-2 text-lg">{formatPrice(item.price)}</p>
                      </div>

                      <div className="flex items-center gap-4 sm:gap-8 justify-between sm:justify-end">
                        <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-2 text-gray-400 hover:text-gray-900"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-10 text-center font-bold text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))}
                            className="p-2 text-gray-400 hover:text-gray-900"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="h-10 w-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4 shadow-sm">
                  <Truck className="h-8 w-8 text-amber-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Vận chuyển 24h</h4>
                    <p className="text-xs text-gray-500">Miễn phí cho đơn từ 10M tại HN & HCM</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4 shadow-sm">
                  <ShieldCheck className="h-8 w-8 text-amber-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">100% Gỗ Tự Nhiên</h4>
                    <p className="text-xs text-gray-500">Bảo hành 5 năm - Đổi trả linh hoạt</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Card */}
            <div className="lg:col-span-4 sticky top-32">
              <div className="bg-gray-900 rounded-3xl p-8 text-white shadow-2xl shadow-gray-300">
                <h2 className="text-2xl font-serif font-bold mb-8 italic">Tổng Đơn Hàng</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-gray-400">
                    <span className="font-medium">Tạm tính:</span>
                    <span className="font-bold text-white">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400">
                    <span className="font-medium">Vận chuyển:</span>
                    <span className="font-bold text-white">
                      {shipping === 0 ? (
                        <span className="text-green-400 uppercase tracking-widest text-xs">Miễn Phí</span>
                      ) : formatPrice(shipping)}
                    </span>
                  </div>
                </div>

                <div className="h-px bg-white/10 mb-8" />

                <div className="flex justify-between items-center mb-10">
                  <span className="text-lg font-medium">Tổng thanh toán:</span>
                  <span className="text-3xl font-bold text-amber-500 tracking-tight">{formatPrice(total)}</span>
                </div>

                <Button asChild size="lg" className="w-full h-16 text-lg font-bold rounded-2xl bg-white text-gray-900 hover:bg-gray-100 transition-all flex items-center justify-center gap-3">
                  <Link href="/checkout">
                    THANH TOÁN NGAY
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                
                <p className="mt-6 text-[10px] text-gray-500 text-center uppercase tracking-widest font-bold">
                  Bảo mật giao dịch bằng tiêu chuẩn quốc tế
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
