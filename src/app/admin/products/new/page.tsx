import { getCategories } from '@/actions/categories'
import { ProductForm } from '../ProductForm'

export default async function NewProductPage() {
  const categoriesRes = await getCategories()
  const categories = categoriesRes.data?.flat || []

  return (
    <div className="py-8 px-4">
      <ProductForm categories={categories} />
    </div>
  )
}
