export const SITE_CONFIG = {
  name: 'Nội Thất Gỗ Việt',
  tagline: 'Tinh Hoa Gỗ Việt - Nâng Tầm Không Gian Sống',
  description: 'Chuyên cung cấp nội thất gỗ tự nhiên cao cấp, thiết kế đẳng cấp cho không gian sống của bạn.',
  phone: '0901 234 567',
  email: 'info@noithatgoviet.vn',
  address: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
}

export const SHIPPING_COST = 150000 // VND
export const FREE_SHIPPING_THRESHOLD = 5000000 // VND

export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Chờ xác nhận',
  CONFIRMED: 'Đã xác nhận',
  PROCESSING: 'Đang xử lý',
  SHIPPED: 'Đang giao',
  DELIVERED: 'Đã giao',
  CANCELLED: 'Đã hủy',
  REFUNDED: 'Đã hoàn tiền',
}

export const ORDER_STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  PROCESSING: 'bg-purple-100 text-purple-800',
  SHIPPED: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
  REFUNDED: 'bg-gray-100 text-gray-800',
}

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Chưa thanh toán',
  PAID: 'Đã thanh toán',
  FAILED: 'Thanh toán thất bại',
  REFUNDED: 'Đã hoàn tiền',
}

export const ITEMS_PER_PAGE = 12
