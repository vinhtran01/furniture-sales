'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import { Button } from './ui/button'

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, total } = useCartStore()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-110 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out sm:max-w-md ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-xl font-serif font-bold text-gray-900">Giỏ Hàng Của Bạn</h2>
          <Button variant="ghost" size="icon" onClick={closeCart} className="rounded-full">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
              <div className="rounded-full bg-(--wood-50) p-6 text-primary">
                <ShoppingBag className="h-10 w-10" />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900">Giỏ hàng trống</p>
                <p className="text-sm text-gray-500 mt-1">
                  Hãy khám phá thêm các sản phẩm nội thất tuyệt đẹp của chúng tôi.
                </p>
              </div>
              <Button onClick={closeCart} asChild className="mt-4 px-8">
                <Link href="/products">Tiếp tục mua sắm</Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variant || 'default'}`} className="flex py-2">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border bg-(--wood-50)">
                    <Image
                      src={item.image || '/placeholder.png'}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <h3 className="line-clamp-2">
                        <Link href={`/products/${item.productId}`} onClick={closeCart}>
                          {item.name}
                        </Link>
                      </h3>
                      <p className="ml-4 whitespace-nowrap">{formatPrice(item.price)}</p>
                    </div>
                    {item.variant && <p className="mt-1 text-sm text-gray-500">{item.variant}</p>}
                    
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center rounded-md border border-gray-200">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variant)}
                          className="px-2 py-1 text-gray-500 hover:text-gray-900 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variant)}
                          className="px-2 py-1 text-gray-500 hover:text-gray-900 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.productId, item.variant)}
                        className="font-medium text-red-500 hover:text-red-600 hover:underline"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50 px-6 py-6">
            <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
              <p>Tạm tính</p>
              <p className="text-xl font-bold">{formatPrice(total())}</p>
            </div>
            <p className="mt-0.5 text-sm text-gray-500 mb-6">
              Phí vận chuyển và thuế sẽ được tính ở bước thanh toán.
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild size="lg" className="w-full h-12 text-base shadow-lg" onClick={closeCart}>
                <Link href="/checkout">Thanh Toán</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full h-12 bg-white" onClick={closeCart}>
                <Link href="/cart">Xem Giỏ Hàng</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
