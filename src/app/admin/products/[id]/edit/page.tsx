import { getCategories } from '@/actions/categories'
import { prisma } from '@/lib/prisma'
import { ProductForm } from '../../ProductForm'
import { notFound } from 'next/navigation'

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  const [categoriesRes, product] = await Promise.all([
    getCategories(),
    prisma.product.findUnique({
      where: { id },
      include: { 
        images: true,
        variants: true 
      }
    })
  ])

  if (!product) notFound()

  const categories = categoriesRes.data?.flat || []

  return (
    <div className="py-8 px-4">
      <ProductForm categories={categories} initialData={product} />
    </div>
  )
}
