export interface Product {
  id: string
  name: string
  slug: string
  description?: string | null
  price: number
  comparePrice?: number | null
  sku?: string | null
  stock: number
  material?: string | null
  dimensions?: string | null
  weight?: number | null
  isFeatured: boolean
  isPublished: boolean
  categoryId: string
  category: Category
  images: ProductImage[]
  variants: ProductVariant[]
  reviews?: Review[]
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string | null
  image?: string | null
  parentId?: string | null
  parent?: Category | null
  children?: Category[]
  _count?: { products: number }
  createdAt: Date
  updatedAt: Date
}

export interface ProductImage {
  id: string
  url: string
  alt?: string | null
  isPrimary: boolean
  order: number
  productId: string
}

export interface ProductVariant {
  id: string
  name: string
  value: string
  price?: number | null
  stock: number
  productId: string
}

export interface Order {
  id: string
  orderNumber: string
  userId?: string | null
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod?: string | null
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  couponCode?: string | null
  shippingName: string
  shippingEmail: string
  shippingPhone: string
  shippingAddress: string
  shippingCity: string
  shippingNote?: string | null
  items: OrderItem[]
  user?: UserProfile | null
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  product: Product
  quantity: number
  price: number
  variant?: string | null
}

export interface Review {
  id: string
  userId: string
  user: UserProfile
  productId: string
  rating: number
  title?: string | null
  comment?: string | null
  isApproved: boolean
  createdAt: Date
}

export interface Coupon {
  id: string
  code: string
  description?: string | null
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minOrderValue?: number | null
  maxDiscount?: number | null
  usageLimit?: number | null
  usedCount: number
  isActive: boolean
  expiresAt?: Date | null
  createdAt: Date
}

export interface UserProfile {
  id: string
  email: string
  name?: string | null
  phone?: string | null
  address?: string | null
  city?: string | null
  avatar?: string | null
  role: 'USER' | 'ADMIN'
  createdAt?: Date
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED'

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ProductFilters {
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  search?: string
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular'
  page?: number
  limit?: number
  isFeatured?: boolean
}

export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalProducts: number
  totalCustomers: number
  revenueChange: number
  ordersChange: number
  recentOrders: Order[]
  topProducts: Array<{ product: Product; totalSold: number }>
}
