import Link from 'next/link'
import Image from 'next/image'
import { getCategories } from '@/actions/categories'

export default async function CategoriesPage() {
  const categoriesRes = await getCategories()
  const categories = categoriesRes.data?.flat || []

  // Fallback data if DB is empty
  const displayCategories = categories.length > 0 ? categories : [
    { id: '1', name: 'Phòng Khách', slug: 'phong-khach', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800', description: 'Nơi gắn kết gia đình' },
    { id: '2', name: 'Phòng Ngủ', slug: 'phong-ngu', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800', description: 'Nơi tìm lại bình yên' },
    { id: '3', name: 'Phòng Ăn', slug: 'phong-an', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=800', description: 'Bữa ăn đầm ấm' },
    { id: '4', name: 'Phòng Làm Việc', slug: 'phong-lam-viec', image: 'https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?q=80&w=800', description: 'Khơi nguồn cảm hứng' },
    { id: '5', name: 'Đồ Trẻ Em', slug: 'tre-em', image: 'https://images.unsplash.com/photo-1519643381401-22c77e60520e?q=80&w=800', description: 'Thế giới của bé' },
    { id: '6', name: 'Trang Trí Nội Thất', slug: 'trang-tri', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800', description: 'Điểm xuyết không gian' },
  ]

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Tất Cả Danh Mục</h1>
          <p className="text-gray-600 text-lg font-light leading-relaxed">
            Duyệt qua các phân mục nội thất được thiết kế và chọn lọc kỹ lưỡng, phù hợp với từng không gian và phong cách sống riêng biệt.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayCategories.map((category: any) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group block relative rounded-2xl overflow-hidden aspect-square border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
              <Image 
                src={category.image || 'https://images.unsplash.com/photo-1594892416399-5f257bde42aa?q=80&w=800'} 
                alt={category.name} 
                fill 
                className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h2 className="text-3xl font-serif font-bold mb-2 transform group-hover:-translate-y-2 transition-transform duration-500">{category.name}</h2>
                <p className="text-gray-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {category.description || 'Khám phá bộ sưu tập đẳng cấp.'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
