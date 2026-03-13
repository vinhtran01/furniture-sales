import { getProducts } from '@/actions/products'
import { getCategories } from '@/actions/categories'
import { ProductCard } from '@/components/ProductCard'
import { ProductFilters } from '@/components/ProductFilters'
import { Button } from '@/components/ui/button'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const sp = await searchParams
  const page = sp.page ? parseInt(sp.page) : 1
  const search = sp.search || undefined
  const sort = sp.sort || undefined
  const categoryId = sp.category || undefined
  const minPrice = sp.minPrice ? parseInt(sp.minPrice) : undefined
  const maxPrice = sp.maxPrice ? parseInt(sp.maxPrice) : undefined

  const [productsResponse, categoriesResponse] = await Promise.all([
    getProducts({
      page,
      limit: 12,
      search,
      sortBy: sort as any,
      categoryId,
      minPrice,
      maxPrice,
    }),
    getCategories()
  ])

  const products = productsResponse?.data?.products || []
  const total = productsResponse?.data?.meta.total || 0
  const categories = categoriesResponse?.data?.flat || []

  return (
    <div className="bg-white min-h-screen pt-24 sm:pt-32 pb-24">
      {/* Header Banner */}
      <div className="bg-gray-50 border-b border-gray-200 w-full pt-16 pb-12 mb-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-6">Trải Nghiệm <span className="italic">Nội Thất</span></h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-light">
            Khám phá bộ sưu tập đồ gỗ đa dạng phong cách, từ chất liệu thiên nhiên và kỹ nghệ thủ công tinh xảo nhất.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Responsive Toolbar */}
        <ProductFilters 
          categories={categories} 
          currentCategoryId={categoryId}
          currentSort={sort}
          total={total}
          showing={products.length}
        />

        {/* Content */}
        {products.length === 0 ? (
          <div className="py-32 flex flex-col items-center justify-center text-center bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-6xl mb-6 opacity-30">🪑</span>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Chưa có sản phẩm nào!</h3>
            <p className="text-gray-500 max-w-sm">Mặt hàng này đang trống, vui lòng thử lại sau hoặc nhập dữ liệu vào cơ sở dữ liệu.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {total > 12 && (
          <div className="mt-20 flex justify-center">
            <Button variant="outline" size="lg" className="h-14 px-12 text-base font-semibold tracking-widest border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all uppercase rounded-full">
              Xem Thêm
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
