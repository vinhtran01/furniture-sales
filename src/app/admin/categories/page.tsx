import { getCategories } from '@/actions/categories'
import { CategoriesTableClient } from './CategoriesTableClient'

export default async function AdminCategoriesPage() {
  const categoriesRes = await getCategories()
  const categories = categoriesRes.data?.flat || []

  return <CategoriesTableClient initialCategories={categories} />
}
