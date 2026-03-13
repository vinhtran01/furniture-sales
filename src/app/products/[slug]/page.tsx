import { getProductBySlug } from '@/actions/products'
import { notFound } from 'next/navigation'
import ProductDetailClient from './ProductDetailClient'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const response = await getProductBySlug(slug)
  if (!response.success || !response.data) return { title: 'Not Found' }

  return {
    title: response.data.name,
    description: response.data.description,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const response = await getProductBySlug(slug)
  
  if (!response.success || !response.data) {
    notFound()
  }

  return <ProductDetailClient product={response.data} />
}
