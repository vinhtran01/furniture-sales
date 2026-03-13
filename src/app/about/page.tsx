import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pt-24 sm:pt-32 pb-24">
      {/* Hero */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8 leading-tight">
            Khởi Nguồn Từ <span className="italic text-amber-600">Đam Mê Gỗ</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
            Thành lập từ ý niệm mang thiên nhiên vào từng nếp nhà. Chúng tôi kết hợp truyền thống điêu khắc gỗ tinh xảo với đường nét thiết kế tối giản hiện đại của xứ Bắc Âu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1594892416399-5f257bde42aa?q=80&w=1000" alt="Xưởng Gỗ" fill className="object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.2em] text-amber-600 uppercase mb-4">TRIẾT LÝ CỦA CHÚNG TÔI</span>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Tính Bền Vững Trong Từng Thớ Gỗ</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 font-light">
              Tại Gỗ Việt, chúng tôi không tạo ra những đồ vật dùng một lần. Chúng tôi chế tác những người bạn đồng hành theo cùng năm tháng. Chất liệu 100% là gỗ tự nhiên khai thác hợp pháp, đi qua hàng chục khâu xử lý chống công vênh cẩn trọng.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10 font-light">
              Với niềm tin rằng vẻ đẹp thực sự đến từ sự tối giản thanh khiết, những thiết kế của chúng tôi luôn tiết chế hoàn toàn những chi tiết dư thừa, tôn vinh họa tiết đường vân tự nhiên, để không gian của bạn “thở” theo cách riêng của nó.
            </p>
            <div>
              <Button asChild size="lg" className="h-14 px-10 text-base font-semibold bg-gray-900 text-white rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-800 transition-all">
                <Link href="/products">Khám Phá Sản Phẩm</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
