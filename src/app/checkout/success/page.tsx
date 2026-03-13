import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderNumber?: string }>
}) {
  const { orderNumber } = await searchParams
  const displayOrderNumber = orderNumber || 'ORD-UNKNOWN'

  return (
    <div className="bg-gray-50/50 min-h-screen py-32 flex items-center justify-center px-6">
      <div className="bg-white max-w-2xl w-full p-12 rounded-[40px] text-center shadow-2xl shadow-gray-200/50 border border-gray-100">
        <div className="flex justify-center mb-10">
          <div className="rounded-full bg-green-50 p-6 animate-bounce-slow">
            <CheckCircle2 className="h-20 w-20 text-green-500" />
          </div>
        </div>
        
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">Cảm ơn bạn đã mua sắm!</h1>
        <p className="text-lg text-gray-600 mb-10 leading-relaxed font-light">
          Đơn hàng <span className="font-bold text-gray-900 bg-amber-50 px-2 py-1 rounded-lg border border-amber-100">{displayOrderNumber}</span> của bạn đã được nhận và đang trong quá trình xử lý. 
          Chúng tôi sẽ sớm liên hệ với bạn để xác nhận thông tin giao hàng.
        </p>

        <div className="bg-gray-50 rounded-3xl p-8 mb-10 text-left border border-gray-100 space-y-4">
          <h2 className="font-bold text-lg text-gray-900">Thông tin hữu ích:</h2>
          <ul className="space-y-4 text-gray-600 text-sm">
            <li className="flex gap-4 items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm border border-gray-100">1</span>
              <p>Bạn sẽ nhận được email xác nhận chi tiết đơn hàng ngay lập tức.</p>
            </li>
            <li className="flex gap-4 items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm border border-gray-100">2</span>
              <p>Trong vòng 24h, nhân viên Gỗ Việt sẽ gọi điện xác nhận thời gian lắp đặt cụ thể.</p>
            </li>
            <li className="flex gap-4 items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm border border-gray-100">3</span>
              <p>Sản phẩm gỗ tự nhiên cần được bảo quản trong môi trường thoáng mát, tránh ánh nắng trực tiếp.</p>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base font-semibold rounded-2xl border-gray-200">
            <Link href="/account/orders">Xem Lịch Sử Mua Hàng</Link>
          </Button>
          <Button asChild size="lg" className="h-14 px-10 text-base font-semibold rounded-2xl bg-gray-900 hover:bg-gray-800 shadow-xl shadow-gray-200 group">
            <Link href="/products" className="flex items-center gap-2">
              Tiếp Tục Mua Sắm <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
