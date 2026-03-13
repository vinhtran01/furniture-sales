'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { saveFile } from '@/lib/upload'

export async function getCategories() {
  try {
    const categories: any[] = await prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { products: { where: { isPublished: true } } }
        }
      }
    })
    
    // Build category tree if needed
    const roots = categories.filter(c => !c.parentId)
    const buildTree = (cats: any[]): any[] => {
      return cats.map(c => {
        const children = categories.filter(child => child.parentId === c.id)
        return { ...c, children: children.length ? buildTree(children) : [] }
      })
    }
    
    const tree = buildTree(roots)
    
    return { success: true, data: { flat: categories, tree } }
  } catch (error) {
    return { success: false, error: 'Lỗi khi lấy danh mục' }
  }
}

export async function getCategoryBySlug(slug: string) {
  try {
    const category = await prisma.category.findUnique({
      where: { slug }
    })
    if (!category) return { success: false, error: 'Không tìm thấy danh mục' }
    return { success: true, data: category }
  } catch (error) {
    return { success: false, error: 'Lỗi khi lấy thông tin danh mục' }
  }
}

export async function createCategory(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const slug = formData.get('slug') as string
    const description = formData.get('description') as string
    const parentId = formData.get('parentId') as string || null
    
    // Handle Image File
    const imageFile = formData.get('imageFile') as File
    let image = formData.get('image') as string || null

    if (imageFile && imageFile.size > 0) {
      image = await saveFile(imageFile, 'categories')
    }

    const category = await prisma.category.create({
      data: { name, slug, description, image, parentId }
    })
    
    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')
    return { success: true, data: category }
  } catch (error) {
    return { success: false, error: 'Lỗi khi tạo danh mục' }
  }
}

export async function updateCategory(id: string, formData: FormData) {
  try {
    const name = formData.get('name') as string
    const slug = formData.get('slug') as string
    const description = formData.get('description') as string
    const parentId = formData.get('parentId') as string || null
    
    // Handle Image File
    const imageFile = formData.get('imageFile') as File
    let image = formData.get('image') as string || null

    if (imageFile && imageFile.size > 0) {
      image = await saveFile(imageFile, 'categories')
    }

    const category = await prisma.category.update({
      where: { id },
      data: { name, slug, description, image, parentId }
    })
    
    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath(`/categories/${category.slug}`)
    revalidatePath('/')
    return { success: true, data: category }
  } catch (error) {
    return { success: false, error: 'Lỗi khi cập nhật danh mục' }
  }
}

export async function deleteCategory(id: string) {
  try {
    // Check if category has products
    const productCount = await prisma.product.count({ where: { categoryId: id } })
    if (productCount > 0) {
      return { success: false, error: 'Không thể xóa danh mục đang có sản phẩm' }
    }

    await prisma.category.delete({ where: { id } })
    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Lỗi khi xóa danh mục' }
  }
}
