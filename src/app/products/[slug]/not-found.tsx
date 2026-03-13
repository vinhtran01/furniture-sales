export default function ProductNotFound() {
  return (
    <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-gray-50">
      <div className="text-center p-12 bg-white rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-6xl text-amber-600 font-serif font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Không tìm thấy sản phẩm</h2>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">
          Sản phẩm bạn đang tìm kiếm có thể đã bị xóa hoặc đường dẫn không hợp lệ. Vui lòng quay lại cửa hàng.
        </p>
        <a href="/products" className="inline-block px-8 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors">
          Quay Về Trang Sản Phẩm
        </a>
      </div>
    </div>
  )
}
