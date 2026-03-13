'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Plus, X, Image as ImageIcon, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createProduct, updateProduct } from '@/actions/products'

export function ProductForm({ categories, initialData }: { categories: any[], initialData?: any }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    slug: initialData?.slug || '',
    description: initialData?.description || '',
    price: initialData?.price ? Number(initialData.price) : 0,
    comparePrice: initialData?.comparePrice ? Number(initialData.comparePrice) : null,
    sku: initialData?.sku || '',
    stock: initialData?.stock || 0,
    categoryId: initialData?.categoryId || (categories[0]?.id || ''),
    isPublished: initialData?.isPublished ?? true,
    isFeatured: initialData?.isFeatured ?? false,
    material: initialData?.material || '',
    dimensions: initialData?.dimensions || '',
  })

  // Local state for images
  const [existingImages, setExistingImages] = useState<any[]>(initialData?.images || [])
  const [newImageFiles, setNewImageFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setNewImageFiles(prev => [...prev, ...files])
      
      const newPreviews = files.map(file => URL.createObjectURL(file))
      setPreviews(prev => [...prev, ...newPreviews])
    }
  }

  const removeExistingImage = (id: string) => {
    setExistingImages(existingImages.filter(img => img.id !== id))
  }

  const removeNewImage = (index: number) => {
    setNewImageFiles(newImageFiles.filter((_, i) => i !== index))
    setPreviews(previews.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const data = new FormData()
      
      // Append basic fields
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, String(value))
      })

      // Append existing images as JSON string
      data.append('images', JSON.stringify(existingImages))

      // Append new image files
      newImageFiles.forEach((file) => {
        data.append('imageFiles', file)
      })

      let result
      if (initialData?.id) {
        result = await updateProduct(initialData.id, data)
      } else {
        result = await createProduct(data)
      }

      if (result.success) {
        router.push('/admin/products')
        router.refresh()
      } else {
        setError(result.error || 'Lỗi khi lưu sản phẩm')
      }
    } catch (err) {
      setError('Lỗi kết nối server')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8 sticky top-0 bg-gray-50/80 backdrop-blur-md py-4 z-10 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} type="button" className="rounded-full bg-white shadow-sm">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-serif font-bold text-gray-900">
              {initialData ? 'Chỉnh Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}
            </h1>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" type="button" onClick={() => router.back()}>Hủy</Button>
          <Button disabled={isLoading} className="bg-amber-600 hover:bg-amber-700 font-bold shadow-lg shadow-amber-200 gap-2">
            <Save className="h-4 w-4" />
            {isLoading ? 'Đang Lưu...' : 'Lưu Sản Phẩm'}
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-amber-500 pl-4">Thông tin cơ bản</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tên sản phẩm</label>
                <Input 
                   required
                   value={formData.name}
                   onChange={(e) => {
                     const name = e.target.value
                     const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
                     setFormData({...formData, name, slug})
                   }}
                   placeholder="VD: Ghế Bành Sofa Scandinavian"
                   className="h-14 text-lg border-gray-100 bg-gray-50 focus:bg-white rounded-2xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Slug (URL)</label>
                <Input 
                   required
                   value={formData.slug}
                   onChange={(e) => setFormData({...formData, slug: e.target.value})}
                   className="h-12 font-mono text-sm border-gray-100 bg-gray-50 focus:bg-white rounded-2xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mô tả chi tiết</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={8}
                  className="w-full p-6 border border-gray-100 bg-gray-50 focus:bg-white rounded-2xl focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-all text-sm leading-relaxed"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-amber-500 pl-4">Hình ảnh sản phẩm</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Existing Images */}
              {existingImages.map((img) => (
                <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 group">
                  <img src={img.url} className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => removeExistingImage(img.id)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}

              {/* New Previews */}
              {previews.map((url, index) => (
                <div key={index} className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 group border border-dashed border-gray-200">
                  <img src={url} className="w-full h-full object-cover opacity-60" />
                  <button 
                    type="button"
                    onClick={() => removeNewImage(index)}
                    className="absolute top-2 right-2 p-1.5 bg-gray-900 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}

              {/* Upload Button */}
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="relative aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-amber-500 hover:text-amber-500 transition-all bg-gray-50/50"
              >
                <Upload className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-widest">Tải ảnh lên</span>
                <input 
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Giá & Tồn kho</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Giá bán (VNĐ)</label>
                <Input 
                  type="number"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                  className="h-12 font-bold text-lg bg-gray-50 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Số lượng tồn</label>
                <Input 
                  type="number"
                  required
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
                  className="h-12 bg-gray-50 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">SKU (Mã SP)</label>
                <Input 
                  value={formData.sku}
                  onChange={(e) => setFormData({...formData, sku: e.target.value})}
                  className="h-12 bg-gray-50 rounded-xl uppercase font-mono"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Phân loại</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Danh mục</label>
                <select 
                  value={formData.categoryId}
                  onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                  className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                <input 
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({...formData, isPublished: e.target.checked})}
                  className="w-5 h-5 rounded accent-amber-600"
                />
                <label htmlFor="isPublished" className="text-sm font-bold text-gray-700">Cho phép bán ngay</label>
              </div>

              <div className="flex items-center gap-3 p-4 bg-amber-50/50 rounded-2xl border border-amber-100/50">
                <input 
                  type="checkbox"
                  id="isFeatured"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
                  className="w-5 h-5 rounded accent-amber-600"
                />
                <label htmlFor="isFeatured" className="text-sm font-bold text-amber-900">Sản phẩm nổi bật</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
