'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Upload, ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createCategory, updateCategory } from '@/actions/categories'

interface CategoryModalProps {
  isOpen: boolean
  onClose: () => void
  category?: any // If present, we're editing
}

export function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    parentId: null as string | null
  })

  // Image state
  const [currentImage, setCurrentImage] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || '',
        slug: category.slug || '',
        description: category.description || '',
        parentId: category.parentId || null
      })
      setCurrentImage(category.image || null)
      setPreview(null)
      setImageFile(null)
    } else {
      setFormData({
        name: '',
        slug: '',
        description: '',
        parentId: null
      })
      setCurrentImage(null)
      setPreview(null)
      setImageFile(null)
    }
  }, [category, isOpen])

  if (!isOpen) return null

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const data = new FormData()
      data.append('name', formData.name)
      data.append('slug', formData.slug)
      data.append('description', formData.description)
      if (formData.parentId) data.append('parentId', formData.parentId)
      
      if (imageFile) {
        data.append('imageFile', imageFile)
      } else if (currentImage) {
        data.append('image', currentImage)
      }

      let result
      if (category) {
        result = await updateCategory(category.id, data)
      } else {
        result = await createCategory(data)
      }

      if (result.success) {
        onClose()
        window.location.reload() // Refresh to see changes
      } else {
        setError(result.error || 'Đã có lỗi xảy ra')
      }
    } catch (err) {
      setError('Lỗi kết nối server')
    } finally {
      setIsLoading(false)
    }
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
    setFormData(prev => ({ ...prev, name, slug }))
  }

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
          <h2 className="text-xl font-serif font-bold text-gray-900">
            {category ? 'Chỉnh Sửa Danh Mục' : 'Thêm Danh Mục Mới'}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100 italic">
              * {error}
            </div>
          )}

          <div className="flex justify-center mb-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="relative h-32 w-32 rounded-3xl overflow-hidden bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-amber-500 hover:text-amber-500 transition-all cursor-pointer group"
            >
              {(preview || currentImage) ? (
                <img src={preview || currentImage!} className="w-full h-full object-cover" />
              ) : (
                <>
                  <Upload className="h-6 w-6" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Tải ảnh lên</span>
                </>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Upload className="h-6 w-6 text-white" />
              </div>
              <input 
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tên Danh Mục</label>
            <Input 
              value={formData.name}
              onChange={handleNameChange}
              placeholder="VD: Phòng Khách"
              required
              className="h-12 border-gray-100 bg-gray-50 focus:bg-white rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Đường Dẫn (URL Slug)</label>
            <Input 
              value={formData.slug}
              onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              placeholder="phong-khach"
              required
              className="h-12 border-gray-100 bg-gray-50 focus:bg-white rounded-xl font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mô Tả</label>
            <textarea 
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Giới thiệu ngắn gọn về danh mục này..."
              rows={3}
              className="w-full p-4 border border-gray-100 bg-gray-50 focus:bg-white rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-all text-sm"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              className="flex-1 h-12 rounded-xl font-bold"
            >
              Hủy
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="flex-1 h-12 rounded-xl bg-gray-900 font-bold shadow-lg shadow-gray-200"
            >
              {isLoading ? 'Đang Lưu...' : category ? 'Cập Nhật' : 'Tạo Mới'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
