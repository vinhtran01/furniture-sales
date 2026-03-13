'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, Info, Minus, Plus, Truck, ArrowRight, ShieldCheck, Star } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'

export default function ProductDetailClient({ product }: { product: any }) {
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const defaultImage = product.images?.find((img: any) => img.isPrimary)?.url || product.images?.[0]?.url || '/placeholder.png'
  const [activeImage, setActiveImage] = useState(defaultImage)
  
  const addItem = useCartStore((state) => state.addItem)
  const openCart = useCartStore((state) => state.openCart)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: activeImage,
      quantity,
      stock: product.stock,
    })
    openCart()
  }

  const handleBuyNow = () => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: activeImage,
      quantity,
      stock: product.stock,
    })
    router.push('/checkout')
  }

  // Placeholder reviews data for UI demo
  const rating = 4.8
  const reviewCount = 124

  return (
    <div className="bg-white min-h-screen pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex text-sm font-medium text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-amber-600">Trang chủ</Link>
          <span className="mx-3">/</span>
          <Link href="/products" className="hover:text-amber-600">Sản phẩm</Link>
          <span className="mx-3">/</span>
          <Link href={`/categories/${product.category?.slug}`} className="hover:text-amber-600">
            {product.category?.name || 'Danh mục'}
          </Link>
          <span className="mx-3">/</span>
          <span className="text-gray-900 truncate max-w-[200px] sm:max-w-xs">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Images Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 sm:gap-6 sticky top-32">
            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex sm:flex-col gap-4 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 hide-scrollbar w-full sm:w-24 shrink-0">
                {product.images.map((img: any) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(img.url)}
                    className={`relative w-20 sm:w-24 aspect-square rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 border-2 
                      ${activeImage === img.url ? 'border-amber-500 ring-2 ring-amber-500/20 shadow-md' : 'border-transparent opacity-60 hover:opacity-100 hover:shadow-md'}`}
                  >
                    <Image src={img.url} alt="Thumbnail" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
            
            {/* Main Image */}
            <div className="relative aspect-square sm:aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
              <Image 
                src={activeImage} 
                alt={product.name} 
                fill 
                className="object-cover object-center transition-opacity duration-500" 
                priority 
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              {product.comparePrice && Number(product.comparePrice) > Number(product.price) && (
                <div className="absolute top-6 right-6 bg-red-500 text-white text-sm uppercase font-bold px-4 py-2 rounded-full tracking-widest shadow-lg">
                  Giảm {Math.round(((Number(product.comparePrice) - Number(product.price)) / Number(product.comparePrice)) * 100)}%
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 flex flex-col pt-2 sm:pt-4">
            
            <span className="inline-block mb-4 text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
              {product.category?.name || 'Mộc'}
            </span>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>
            
            {/* Reviews */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-900">{rating} / 5</span>
              <span className="text-sm text-gray-500 underline decoration-gray-300 underline-offset-4 cursor-pointer hover:text-gray-900">
                ({reviewCount} Đánh giá)
              </span>
            </div>
            
            {/* Pricing */}
            <div className="flex flex-wrap items-end gap-x-4 gap-y-2 mb-8">
              <span className="text-4xl font-bold text-gray-900 tracking-tight">
                {formatPrice(Number(product.price))}
              </span>
              {product.comparePrice && Number(product.comparePrice) > Number(product.price) && (
                <span className="text-xl text-gray-400 line-through mb-1">
                  {formatPrice(Number(product.comparePrice))}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-8 text-base sm:text-lg leading-relaxed font-light">
              {product.description || 'Sản phẩm nội thất cao cấp mang phong cách Scandinavian tối giản, sử dụng vật liệu gỗ tự nhiên bền đẹp, mang đến sự ấm áp và thanh lịch cho mọi không gian sống. Thiết kế thân thiện với môi trường và hoàn thiện thủ công.'}
            </p>

            <div className="space-y-8 mb-10">
              {/* Quantity */}
              <div>
                <span className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Số lượng</span>
                <div className="flex items-center gap-6">
                  <div className="inline-flex items-center rounded-xl border-2 border-gray-200 bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 sm:py-4 text-gray-500 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-amber-50 rounded-l-lg"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-lg text-gray-900 select-none">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 py-3 sm:py-4 text-gray-500 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-amber-50 rounded-r-lg"
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">Tính trạng</span>
                    <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {product.stock > 0 ? `Còn ${product.stock} sản phẩm` : 'Hết hàng'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                onClick={handleAddToCart} 
                disabled={product.stock <= 0}
                size="lg" 
                className="flex-1 h-16 sm:h-14 text-lg font-bold tracking-wide rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 bg-gray-900 text-white hover:bg-gray-800"
              >
                Thêm Vào Giỏ
              </Button>
              <Button 
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                variant="outline" 
                size="lg" 
                className="flex-1 h-16 sm:h-14 text-lg font-bold tracking-wide rounded-xl border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white transition-all disabled:opacity-50"
              >
                Mua Ngay
              </Button>
            </div>

            {/* Trust Policies Accordion styled list */}
            <div className="bg-gray-50/50 rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-6 text-[15px]">
              <div className="flex items-start gap-4">
                <Truck className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900">Giao hàng & Lắp đặt miễn phí</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">Áp dụng cho mọi khu vực nội thành TP.HCM (Quận 1, 3, 5, 10, Phú Nhuận...)</p>
                </div>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="flex items-start gap-4">
                <ShieldCheck className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900">Bảo hành gỗ tự nhiên 5 năm</h4>
                  <p className="text-gray-500 mt-1 leading-relaxed">Chúng tôi cam kết sử dụng 100% gỗ nguyên khối cho các chi tiết cốt lõi, bảo hành không cong vênh mối mọt.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-24 pt-16 border-t border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="md:w-1/3">
              <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6">Đánh giá khách hàng</h3>
              <div className="flex items-center gap-6 mb-8">
                <span className="text-6xl font-bold text-gray-900">{rating}</span>
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-500">Dựa trên {reviewCount} đánh giá</span>
                </div>
              </div>
              
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-700 w-4">{star}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: star === 5 ? '85%' : star === 4 ? '12%' : '1%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-400 w-8">{star === 5 ? '85%' : star === 4 ? '12%' : '1%'}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:w-2/3 space-y-10">
              {/* Mock Reviews List */}
              {[1, 2].map((i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500">
                        {i === 1 ? 'N' : 'T'}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{i === 1 ? 'Nguyễn Anh Duy' : 'Thanh Thảo'}</h4>
                        <div className="flex items-center gap-1 text-amber-500 mt-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-gray-400 italic">2 tuần trước</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed font-light italic">
                    {i === 1 
                      ? "Sản phẩm hoàn thiện cực kỳ tinh xảo. Vân gỗ tự nhiên rất đẹp, đóng gói cẩn thận. Rất hài lòng với dịch vụ lắp đặt của Gỗ Việt." 
                      : "Bàn ăn rất chắc chắn, phong cách tối giản đúng ý mình. Giao hàng đúng hẹn. Sẽ còn ủng hộ shop tiếp!"
                    }
                  </p>
                </div>
              ))}
              
              <Button variant="outline" className="w-full h-14 rounded-2xl border-2 border-gray-100 text-gray-600 font-bold tracking-widest hover:bg-gray-50 uppercase">
                Xem Thêm 122 Đánh Giá
              </Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
