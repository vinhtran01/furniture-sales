'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { generateOrderNumber } from '@/lib/utils'
import { SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '@/lib/constants'
import { revalidatePath } from 'next/cache'

export async function createOrder(data: {
  items: Array<{ productId: string; quantity: number; variant?: string }>
  shippingName: string
  shippingEmail: string
  shippingPhone: string
  shippingAddress: string
  shippingCity: string
  shippingNote?: string
  paymentMethod: string
  couponCode?: string
}) {
  try {
    const session = await getSession()

    // Validate products and compute prices
    const productIds = data.items.map((i) => i.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, isPublished: true },
      include: { images: { where: { isPrimary: true } } },
    })

    if (products.length !== data.items.length) {
      return { success: false, error: 'Một số sản phẩm không còn khả dụng' }
    }

    const orderItems = data.items.map((item) => {
      const product = products.find((p: any) => p.id === item.productId)!
      if (product.stock < item.quantity) {
        throw new Error(`Sản phẩm "${product.name}" không đủ tồn kho`)
      }
      return {
        productId: item.productId,
        quantity: item.quantity,
        price: Number(product.price),
        variant: item.variant,
      }
    })

    const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
    let discount = 0

    // Validate coupon
    if (data.couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: {
          code: data.couponCode,
          isActive: true,
        },
      })
      
      if (coupon) {
        const now = new Date()
        const isExpired = coupon.expiresAt && coupon.expiresAt < now
        const isLimitReached = coupon.usageLimit && coupon.usedCount >= coupon.usageLimit
        const isMinOrderMet = !coupon.minOrderValue || subtotal >= Number(coupon.minOrderValue)

        if (!isExpired && !isLimitReached && isMinOrderMet) {
          if (coupon.discountType === 'percentage') {
            discount = (subtotal * Number(coupon.discountValue)) / 100
            if (coupon.maxDiscount) {
              discount = Math.min(discount, Number(coupon.maxDiscount))
            }
          } else {
            discount = Number(coupon.discountValue)
          }
        }
      }
    }

    const total = subtotal + shippingCost - discount

    const order = await prisma.$transaction(async (tx: any) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          userId: session?.id,
          subtotal,
          shippingCost,
          discount,
          total,
          couponCode: data.couponCode,
          paymentMethod: data.paymentMethod,
          shippingName: data.shippingName,
          shippingEmail: data.shippingEmail,
          shippingPhone: data.shippingPhone,
          shippingAddress: data.shippingAddress,
          shippingCity: data.shippingCity,
          shippingNote: data.shippingNote,
          items: {
            create: orderItems,
          },
        },
        include: { items: true },
      })

      // Update stock
      for (const item of orderItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        })
      }

      // Update coupon usage
      if (data.couponCode) {
        await tx.coupon.updateMany({
          where: { code: data.couponCode },
          data: { usedCount: { increment: 1 } },
        })
      }

      // Clear cart if logged in
      if (session) {
        await tx.cartItem.deleteMany({ where: { userId: session.id } })
      }

      return newOrder
    })

    revalidatePath('/orders')
    revalidatePath('/account/orders')
    revalidatePath('/admin/orders')
    return { success: true, data: { orderId: order.id, orderNumber: order.orderNumber } }
  } catch (error) {
    console.error(error)
    return { success: false, error: error instanceof Error ? error.message : 'Đặt hàng thất bại' }
  }
}

export async function validateCoupon(code: string, subtotal: number) {
  try {
    const coupon = await prisma.coupon.findFirst({
      where: {
        code: code.toUpperCase(),
        isActive: true,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
    })

    if (!coupon) return { success: false, error: 'Mã giảm giá không hợp lệ' }
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return { success: false, error: 'Mã giảm giá đã hết lượt sử dụng' }
    }
    if (coupon.minOrderValue && subtotal < Number(coupon.minOrderValue)) {
      return {
        success: false,
        error: `Đơn hàng tối thiểu ${Number(coupon.minOrderValue).toLocaleString('vi-VN')}đ`,
      }
    }

    let discount = 0
    if (coupon.discountType === 'percentage') {
      discount = (subtotal * Number(coupon.discountValue)) / 100
      if (coupon.maxDiscount) discount = Math.min(discount, Number(coupon.maxDiscount))
    } else {
      discount = Number(coupon.discountValue)
    }

    return {
      success: true,
      data: {
        code: coupon.code,
        discount,
        description: coupon.description,
      },
    }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra' }
  }
}
export async function getOrderByNumber(orderNumber: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: {
          include: {
            product: {
              include: { images: { where: { isPrimary: true } } }
            }
          }
        }
      }
    })

    if (!order) return { success: false, error: 'Không tìm thấy đơn hàng' }

    return {
      success: true,
      data: {
        ...order,
        subtotal: Number(order.subtotal),
        shippingCost: Number(order.shippingCost),
        discount: Number(order.discount),
        total: Number(order.total),
        items: order.items.map((item: any) => ({
          ...item,
          price: Number(item.price),
        }))
      }
    }
  } catch (error) {
    return { success: false, error: 'Đã có lỗi xảy ra' }
  }
}
