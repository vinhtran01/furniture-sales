import { getProducts } from '@/actions/products'
import { ProductCard } from '@/components/ProductCard'
import { Search } from 'lucide-react'
import { Product } from '@/types'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams
  const query = q || ''
  
  const productsResponse = await getProducts({
    search: query,
    limit: 20,
  })

  const products: Product[] = (productsResponse?.data?.products || []).map((p: any) => ({
    ...p,
    price: Number(p.price)
  })) as Product[]

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Tìm kiếm sản phẩm</h1>
            <p className="text-gray-500 text-lg">
              {query ? (
                <>Tìm thấy <strong>{products.length}</strong> sản phẩm cho từ khóa "<strong>{query}</strong>"</>
              ) : (
                'Nhập tên sản phẩm bạn muốn tìm kiếm...'
              )}
            </p>
          </div>
          
          <form action="/search" className="w-full max-w-md relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-amber-600 transition-colors" />
            <input 
              name="q"
              defaultValue={query}
              placeholder="Tìm sofa, bàn ăn, giường..."
              className="w-full h-14 pl-12 pr-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-all"
            />
          </form>
        </div>

        {products.length === 0 ? (
          <div className="py-32 text-center bg-gray-50/50 rounded-[40px] border border-dashed border-gray-200">
             <div className="h-24 w-24 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-6">
               <Search className="h-10 w-10 text-gray-300" />
             </div>
             <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
             <p className="text-gray-500 max-w-xs mx-auto mb-8">Vui lòng kiểm tra lại chính tả hoặc thử tìm kiếm với các từ khóa chung hơn.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product as Product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
