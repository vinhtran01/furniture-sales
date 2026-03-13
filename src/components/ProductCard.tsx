'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Eye } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { useCartStore } from '@/store/cart'

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem)
  const openCart = useCartStore((state) => state.openCart)

  const primaryImage = product.images?.[0]?.url || '/placeholder.png'

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: primaryImage,
      quantity: 1,
      stock: product.stock || 10,
    })
    openCart()
  }

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Image Container */}
      <Link href={`/products/${product.slug}`} className="relative aspect-4/5 w-full bg-gray-50 overflow-hidden">
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Badges */}
        {product.isFeatured && (
          <div className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-full tracking-wider shadow-md z-10">
            Nổi Bật
          </div>
        )}
        
        {product.comparePrice && Number(product.comparePrice) > Number(product.price) && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-full tracking-wider shadow-md z-10">
            -{Math.round(((Number(product.comparePrice) - Number(product.price)) / Number(product.comparePrice)) * 100)}%
          </div>
        )}

        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button 
            onClick={handleAddToCart}
            className="h-12 w-12 rounded-full bg-white text-gray-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg"
            title="Thêm vào giỏ"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
          <div className="h-12 w-12 rounded-full bg-white text-gray-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75 shadow-lg">
            <Eye className="h-5 w-5" />
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col grow text-center">
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-medium">
          {product.category?.name || 'Trang Trí'}
        </span>
        <Link href={`/products/${product.slug}`} className="text-lg font-semibold text-gray-900 mb-2 hover:text-amber-600 transition-colors line-clamp-2">
          {product.name}
        </Link>
        
        <div className="mt-auto flex items-center justify-center gap-3">
          <span className="text-lg font-bold text-amber-600">
            {formatPrice(Number(product.price))}
          </span>
          {product.comparePrice && Number(product.comparePrice) > Number(product.price) && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(Number(product.comparePrice))}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
