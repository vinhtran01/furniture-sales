import { getProducts } from '@/actions/products'
import { ProductsTableClient } from './ProductsTableClient'

export default async function AdminProductsPage() {
  const productsRes = await getProducts({ limit: 100 })
  const products = productsRes.data?.products || []

  return <ProductsTableClient initialProducts={products} />
}
