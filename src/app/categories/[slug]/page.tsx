import { getProducts } from '@/actions/products'
import { prisma } from '@/lib/prisma'
import { ProductCard } from '@/components/ProductCard'
import { notFound } from 'next/navigation'
import Image from 'next/image'

export default async function CategoryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams?: Promise<{ [key: string]: string | undefined }>
}) {
  const { slug } = await params
  
  // Fetch category details
  const category = await prisma.category.findUnique({
    where: { slug },
  })

  if (!category) {
    notFound()
  }

  const productsResponse = await getProducts({
    categoryId: category?.id,
    limit: 12,
  })

  const products = productsResponse?.data?.products || []

  return (
    <div className="bg-white min-h-screen pt-24 sm:pt-32 pb-24">
      {/* Category Header */}
      <div className="relative h-[250px] sm:h-[400px] w-full mb-16 overflow-hidden">
        <Image 
          src={category?.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2000'} 
          alt={category?.name || 'Category'} 
          fill 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white mb-6 drop-shadow-lg">
              {category?.name || 'Danh Mục'}
            </h1>
            <p className="text-gray-200 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              {category?.description || 'Những giải pháp nội thất tinh tế cho không gian sống của bạn.'}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 border-b border-gray-100 pb-8 gap-4">
          <h2 className="text-2xl font-serif font-bold text-gray-900 italic">
            Bộ Sưu Tập <span className="text-amber-600">"{category?.name}"</span>
          </h2>
          <p className="text-sm text-gray-500 font-medium bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
            Tìm thấy <span className="text-gray-900 font-bold">{products.length}</span> sản phẩm phù hợp
          </p>
        </div>

        {products.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200">
            <div className="h-20 w-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6">
              <span className="text-4xl">🪑</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Chưa có sản phẩm</h3>
            <p className="text-gray-500 max-w-xs mx-auto">
              Danh mục này hiện chưa có sản phẩm nào. Chúng tôi sẽ cập nhật sớm nhất!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
