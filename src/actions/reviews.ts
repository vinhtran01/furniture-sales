'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function addReview(data: {
  productId: string
  rating: number
  title?: string
  comment?: string
}) {
  const session = await getSession()
  if (!session) return { success: false, error: 'Vui lòng đăng nhập để đánh giá' }

  try {
    const review = await prisma.review.upsert({
      where: { userId_productId: { userId: session.id, productId: data.productId } },
      update: { rating: data.rating, title: data.title, comment: data.comment },
      create: {
        userId: session.id,
        productId: data.productId,
        rating: data.rating,
        title: data.title,
        comment: data.comment,
      },
    })
    revalidatePath(`/products/${data.productId}`)
    return { success: true, data: review }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra' }
  }
}

export async function getProductReviews(productId: string, page = 1, limit = 10) {
  try {
    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where: { productId, isApproved: true },
        include: { user: { select: { id: true, name: true, avatar: true, email: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.review.count({ where: { productId, isApproved: true } }),
    ])

    const ratingStats = await prisma.review.groupBy({
      by: ['rating'],
      where: { productId, isApproved: true },
      _count: true,
    })

    const avgRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)

    return {
      success: true,
      data: { reviews, total, avgRating, ratingStats },
    }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra' }
  }
}
