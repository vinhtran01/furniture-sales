'use server'

import { prisma } from '@/lib/prisma'
import { ProductFilters } from '@/types'
import { revalidatePath } from 'next/cache'
import { saveFile } from '@/lib/upload'

export async function getProducts(filters?: ProductFilters) {
  try {
    const { categoryId, minPrice, maxPrice, search, sortBy, page = 1, limit = 12, isFeatured } = filters || {}
    
    const where: any = { isPublished: true }
    
    if (categoryId) where.categoryId = categoryId
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {}
      if (minPrice !== undefined) where.price.gte = minPrice
      if (maxPrice !== undefined) where.price.lte = maxPrice
    }
    if (isFeatured !== undefined) where.isFeatured = isFeatured

    let orderBy: any = { createdAt: 'desc' }
    if (sortBy === 'price_asc') orderBy = { price: 'asc' }
    else if (sortBy === 'price_desc') orderBy = { price: 'desc' }
    else if (sortBy === 'newest') orderBy = { createdAt: 'desc' }
    // Note: popular sort requires counting order items, simplified here
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { 
          images: { orderBy: { order: 'asc' } },
          category: { select: { id: true, name: true, slug: true } }
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where }),
    ])

    return {
      success: true,
      data: {
        products: products.map((p: any) => ({
          ...p,
          price: Number(p.price),
          comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
          weight: p.weight ? Number(p.weight) : null,
        })),
        meta: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    }
  } catch (error) {
    return { success: false, error: 'Lỗi khi lấy danh sách sản phẩm' }
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug, isPublished: true },
      include: {
        images: { orderBy: { order: 'asc' } },
        category: true,
        variants: true,
      },
    })
    
    if (!product) return { success: false, error: 'Không tìm thấy sản phẩm' }
    
    const plainProduct = {
      ...product,
      price: Number(product.price),
      comparePrice: product.comparePrice ? Number(product.comparePrice) : null,
      weight: product.weight ? Number(product.weight) : null,
      variants: product.variants.map(v => ({
        ...v,
        price: v.price ? Number(v.price) : null
      }))
    }
    
    return { success: true, data: plainProduct }
  } catch (error) {
    return { success: false, error: 'Lỗi khi lấy thông tin sản phẩm' }
  }
}

export async function getFeaturedProducts(limit = 4) {
  try {
    const products = await prisma.product.findMany({
      where: { isFeatured: true, isPublished: true },
      include: {
        images: { where: { isPrimary: true } },
        category: { select: { id: true, name: true, slug: true } }
      },
      take: limit,
      orderBy: { createdAt: 'desc' }
    })

    return {
      success: true,
      data: {
        products: products.map((p: any) => ({
          ...p,
          price: Number(p.price),
          comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
          weight: p.weight ? Number(p.weight) : null,
        }))
      }
    }
  } catch (error) {
    return { success: false, error: 'Lỗi khi lấy sản phẩm nổi bật' }
  }
}


export async function getRelatedProducts(productId: string, categoryId: string, limit = 4) {
  try {
    const products = await prisma.product.findMany({
      where: { categoryId, id: { not: productId }, isPublished: true },
      include: { images: { orderBy: { order: 'asc' }, take: 1 } },
      orderBy: { createdAt: 'desc' },
      take: limit,
    })
    return {
      success: true,
      data: products.map((p: any) => ({
        ...p,
        price: Number(p.price),
        comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
        weight: p.weight ? Number(p.weight) : null,
      })),
    }
  } catch (error) {
    return { success: false, error: 'Lỗi khi lấy sản phẩm liên quan' }
  }
}

export async function createProduct(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const slug = formData.get('slug') as string
    const description = formData.get('description') as string
    const price = Number(formData.get('price'))
    const comparePrice = formData.get('comparePrice') ? Number(formData.get('comparePrice')) : null
    const sku = formData.get('sku') as string
    const stock = Number(formData.get('stock'))
    const categoryId = formData.get('categoryId') as string
    const isPublished = formData.get('isPublished') === 'true'
    const isFeatured = formData.get('isFeatured') === 'true'
    const material = formData.get('material') as string
    const dimensions = formData.get('dimensions') as string
    const weight = formData.get('weight') ? Number(formData.get('weight')) : null

    // Handle Image Files
    const imageFiles = formData.getAll('imageFiles') as File[]
    const imageUrls: string[] = []

    for (const file of imageFiles) {
      if (file.size > 0) {
        const url = await saveFile(file, 'products')
        imageUrls.push(url)
      }
    }

    // fallback to existing images if any (e.g. from links)
    const existingImageUrls = JSON.parse((formData.get('images') as string) || '[]')

    const product = await prisma.product.create({
      data: {
        name, slug, description, price, comparePrice, sku, stock, categoryId, isPublished, isFeatured, material, dimensions, weight,
        images: {
          create: [
            ...imageUrls.map((url, index) => ({
              url,
              alt: name,
              order: index,
              isPrimary: index === 0 && existingImageUrls.length === 0,
            })),
            ...existingImageUrls.map((img: any, index: number) => ({
              url: img.url,
              alt: img.alt || name,
              order: imageUrls.length + index,
              isPrimary: imageUrls.length === 0 && index === 0,
            }))
          ]
        }
      }
    })
    
    revalidatePath('/admin/products')
    revalidatePath('/products')
    return { success: true, data: product }
  } catch (error: any) {
    console.error('Create product error:', error)
    return { success: false, error: error.message || 'Lỗi khi tạo sản phẩm' }
  }
}

export async function updateProduct(id: string, formData: FormData) {
  try {
    const name = formData.get('name') as string
    const slug = formData.get('slug') as string
    const description = formData.get('description') as string
    const price = Number(formData.get('price'))
    const comparePrice = formData.get('comparePrice') ? Number(formData.get('comparePrice')) : null
    const sku = formData.get('sku') as string
    const stock = Number(formData.get('stock'))
    const categoryId = formData.get('categoryId') as string
    const isPublished = formData.get('isPublished') === 'true'
    const isFeatured = formData.get('isFeatured') === 'true'
    const material = formData.get('material') as string
    const dimensions = formData.get('dimensions') as string

    // Handle Image Files
    const imageFiles = formData.getAll('imageFiles') as File[]
    const newImageUrls: string[] = []

    for (const file of imageFiles) {
      if (file.name !== 'undefined' && file.size > 0) {
        const url = await saveFile(file, 'products')
        newImageUrls.push(url)
      }
    }

    const existingImageUrls = JSON.parse((formData.get('images') as string) || '[]')
    
    const product = await prisma.$transaction(async (tx) => {
      // 1. Update main fields
      const updatedProduct = await tx.product.update({
        where: { id },
        data: { name, slug, description, price, comparePrice, sku, stock, categoryId, isPublished, isFeatured, material, dimensions }
      })

      // 2. Sync images
      // Delete old images
      await tx.productImage.deleteMany({ where: { productId: id } })
      
      const allImages = [
        ...newImageUrls.map((url, index) => ({
          productId: id,
          url,
          alt: name,
          order: index,
          isPrimary: index === 0,
        })),
        ...existingImageUrls.map((img: any, index: number) => ({
          productId: id,
          url: img.url,
          alt: img.alt || name,
          order: newImageUrls.length + index,
          isPrimary: newImageUrls.length === 0 && index === 0,
        }))
      ]

      await tx.productImage.createMany({ data: allImages })

      return updatedProduct
    })

    revalidatePath('/admin/products')
    revalidatePath(`/products/${product.slug}`)
    revalidatePath('/products')
    revalidatePath('/')
    
    return { success: true, data: product }
  } catch (error: any) {
    console.error('Update product error:', error)
    return { success: false, error: 'Lỗi khi cập nhật sản phẩm' }
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({
      where: { id }
    })
    revalidatePath('/admin/products')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Lỗi khi xóa sản phẩm' }
  }
}
