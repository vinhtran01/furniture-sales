import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/ProductCard'
import { getFeaturedProducts } from '@/actions/products'
import { ArrowRight, Truck, Shield, Clock } from 'lucide-react'
import { Product } from '@/types'

const defaultFeatures: Product[] = [
  { id: '1', name: 'Ghế Bành Sofa Bắc Âu', price: 4500000, comparePrice: 5000000, slug: 'ghe-banh-sofa', category: { id: 'cat1', name: 'Ghế Bành', slug: 'ghe-banh', createdAt: new Date(), updatedAt: new Date() }, images: [{ id: 'img1', url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=800', isPrimary: true, order: 0, productId: '1' }], isFeatured: true, isPublished: true, categoryId: 'cat1', stock: 10, createdAt: new Date(), updatedAt: new Date(), variants: [] },
  { id: '2', name: 'Bàn Ăn Gỗ Sồi Nguyên Khối', price: 12500000, slug: 'ban-an-go-soi', category: { id: 'cat2', name: 'Bàn Ăn', slug: 'ban-an', createdAt: new Date(), updatedAt: new Date() }, images: [{ id: 'img2', url: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=800', isPrimary: true, order: 0, productId: '2' }], isFeatured: true, isPublished: true, categoryId: 'cat2', stock: 5, createdAt: new Date(), updatedAt: new Date(), variants: [] },
  { id: '3', name: 'Giường Ngủ Kyoto Minimalist', price: 18000000, comparePrice: 22000000, slug: 'giuong-ngu-kyoto', category: { id: 'cat3', name: 'Giường Ngủ', slug: 'giuong-ngu', createdAt: new Date(), updatedAt: new Date() }, images: [{ id: 'img3', url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800', isPrimary: true, order: 0, productId: '3' }], isFeatured: false, isPublished: true, categoryId: 'cat3', stock: 3, createdAt: new Date(), updatedAt: new Date(), variants: [] },
  { id: '4', name: 'Kệ TV Hiện Đại', price: 6800000, slug: 'ke-tv-hien-dai', category: { id: 'cat4', name: 'Kệ Tủ', slug: 'ke-tù', createdAt: new Date(), updatedAt: new Date() }, images: [{ id: 'img4', url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800', isPrimary: true, order: 0, productId: '4' }], isFeatured: false, isPublished: true, categoryId: 'cat4', stock: 8, createdAt: new Date(), updatedAt: new Date(), variants: [] },
]

export default async function Home() {
  const productsResponse = await getFeaturedProducts(4)
  const products: Product[] = productsResponse?.data?.products && productsResponse.data.products.length > 0 
    ? (productsResponse.data.products as Product[])
    : defaultFeatures

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full bg-(--wood-50)">
        <Image
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2000"
          alt="Không gian nội thất gỗ cao cấp phong cách Scandinavian"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 mt-16 sm:mt-0">
            <div className="max-w-2xl text-white animate-fade-in translate-y-10">
              <span className="inline-block mb-6 px-4 py-1 border border-amber-500 text-amber-500 rounded-full text-xs font-bold tracking-[0.2em] uppercase">
                Bộ Sưu Tập Mùa Thu 2026
              </span>
              <h1 className="mb-6 text-5xl font-serif font-bold tracking-tight md:text-6xl lg:text-7xl leading-tight">
                Không Gian Sống <br className="hidden sm:block"/>
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-200 to-amber-600">
                  Hoàn Hảo
                </span>
              </h1>
              <p className="mb-10 text-lg sm:text-xl text-gray-300 font-light leading-relaxed max-w-lg">
                Mang phong cách Bắc Âu tinh tế vào không gian của bạn qua từng đường nét vân gỗ tự nhiên, thiết kế tối giản và trường tồn với thời gian.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-14 px-10 text-base font-semibold tracking-wide bg-amber-600 hover:bg-amber-700 border-none shadow-xl shadow-amber-900/20">
                  <Link href="/products">Mua Sắm Ngay</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base font-semibold tracking-wide border-2 border-white text-white hover:bg-white hover:text-black bg-transparent">
                  <Link href="/about">Câu Chuyện Của Chúng Tôi</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-b border-gray-100 bg-white py-16 -mt-8 relative z-20 rounded-t-3xl shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center gap-4 group">
              <div className="h-16 w-16 rounded-2xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <Truck className="h-8 w-8 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold tracking-wide text-gray-900 mb-2">Miễn Phí Giao Hàng</h3>
                <p className="text-sm text-gray-500 font-medium">Áp dụng cho mọi đơn hàng từ 5.000.000đ tại khu vực TP.HCM</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 group">
              <div className="h-16 w-16 rounded-2xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <Shield className="h-8 w-8 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold tracking-wide text-gray-900 mb-2">Bảo Hành 5 Năm</h3>
                <p className="text-sm text-gray-500 font-medium">Cam kết chất lượng gỗ vững bền, 100% không mối mọt từ nhà sản xuất</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 group">
              <div className="h-16 w-16 rounded-2xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <Clock className="h-8 w-8 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold tracking-wide text-gray-900 mb-2">Hoàn Trả 30 Ngày</h3>
                <p className="text-sm text-gray-500 font-medium">Linh hoạt và dễ dàng đổi trả trong 30 ngày nếu không ưng ý với sản phẩm</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
            <div className="max-w-xl">
              <h2 className="text-sm font-bold tracking-[0.2em] text-amber-600 uppercase mb-3">Tâm Điểm Bán Chạy</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-gray-900 mb-4">
                Tuyệt Tác Được <br/> 
                <span className="italic font-light">Yêu Thích Nhất</span>
              </h3>
              <p className="text-gray-500 text-lg">Những thiết kế nội thất bán chạy nhất, mang vẻ đẹp vượt thời gian đến tổ ấm của bạn.</p>
            </div>
            <Link href="/products" className="hidden md:flex mt-8 items-center gap-2 group border-b-2 border-amber-600 pb-1 text-lg font-semibold text-gray-900 hover:text-amber-600 transition-colors">
              Xem tất cả sản phẩm
              <ArrowRight className="h-5 w-5 transform group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 md:hidden flex justify-center">
            <Button asChild variant="outline" size="lg" className="w-full h-14 text-base tracking-widest border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all">
              <Link href="/products">XEM TẤT CẢ SẢN PHẨM</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-[0.2em] text-amber-600 uppercase mb-3">Không Gian Của Bạn</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-gray-900">
              Cảm Hứng <span className="italic font-light">Phòng Ốc</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px] lg:auto-rows-[400px]">
            {/* Main Category */}
            <Link href="/categories/phong-khach" className="group relative rounded-3xl overflow-hidden col-span-1 md:col-span-2 lg:col-span-2 shadow-sm hover:shadow-xl transition-all duration-500">
              <Image src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200" alt="Phòng Khách" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
              <div className="absolute inset-x-8 bottom-8 text-white">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wider uppercase mb-3 text-white border border-white/30">Nổi Bật</span>
                <h3 className="text-4xl font-serif font-bold mb-3">Phòng Khách</h3>
                <p className="text-gray-200 text-lg opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 max-w-md">Trái tim của ngôi nhà, nơi lưu giữ những phút giây đầm ấm của gia đình.</p>
              </div>
            </Link>

            {/* Other Categories */}
            <Link href="/categories/phong-ngu" className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <Image src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800" alt="Phòng Ngủ" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
              <div className="absolute inset-x-8 bottom-8 text-white text-center">
                <h3 className="text-3xl font-serif font-bold mb-2">Phòng Ngủ</h3>
                <span className="text-amber-300 text-sm font-semibold tracking-widest uppercase opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">Mua Sắm &rarr;</span>
              </div>
            </Link>

            <Link href="/categories/phong-an" className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <Image src="https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=800" alt="Phòng Ăn" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
              <div className="absolute inset-x-8 bottom-8 text-white text-center">
                <h3 className="text-3xl font-serif font-bold mb-2">Phòng Ăn</h3>
                <span className="text-amber-300 text-sm font-semibold tracking-widest uppercase opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">Mua Sắm &rarr;</span>
              </div>
            </Link>
            
            <Link href="/categories/phong-lam-viec" className="group relative rounded-3xl overflow-hidden col-span-1 md:col-span-2 lg:col-span-2 shadow-sm hover:shadow-xl transition-all duration-500">
              <Image src="https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?q=80&w=1200" alt="Phòng Làm Việc" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
              <div className="absolute inset-x-8 bottom-8 text-white">
                <h3 className="text-4xl font-serif font-bold mb-2">Phòng Làm Việc</h3>
                <span className="text-amber-300 text-sm font-semibold tracking-widest uppercase opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">Mua Sắm &rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Story Banner */}
      <section className="py-0 bg-[#f8f6f4] relative overflow-hidden">
        <div className="mx-auto flex flex-col lg:flex-row min-h-[600px] w-full items-stretch">
          <div className="flex-1 px-8 py-20 lg:p-24 flex flex-col justify-center order-2 lg:order-1 relative z-10 w-full lg:w-1/2">
            <h2 className="text-sm font-bold tracking-[0.2em] text-amber-600 uppercase mb-4">Câu Chuyện Của Kỹ Nghệ Gỗ</h2>
            <h3 className="text-4xl lg:text-5xl font-serif font-bold tracking-tight text-gray-900 mb-6 leading-tight">
              Sức Sống Của Cây, <br className="hidden md:block"/>
               Hồn Của <span className="italic font-light">Thợ Thủ Công</span>
            </h3>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed font-light">
              Mỗi sản phẩm nội thất tại Gỗ Việt đều được tuyển chọn kỹ lưỡng, trải qua bàn tay điêu luyện của những người thợ làm mộc lành nghề nhất. Chúng tôi không chỉ bán đồ vật, chúng tôi bán nghệ thuật chế tác và lối sống tĩnh tại.
            </p>
            <div>
              <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base font-semibold tracking-widest border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all">
                <Link href="/about">GẶP GỠ NGHỆ NHÂN CHÚNG TÔI</Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 relative order-1 lg:order-2 w-full lg:w-1/2 min-h-[400px] lg:min-h-full">
            <Image 
              src="https://images.unsplash.com/photo-1594892416399-5f257bde42aa?q=80&w=1200" 
              alt="Thiết kế mộc mạc" 
              fill 
              className="object-cover" 
            />
          </div>
        </div>
      </section>
    </>
  )
}
