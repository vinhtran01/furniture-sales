'use client'

import { useState } from 'react'
import { SlidersHorizontal, X, Check } from 'lucide-react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { Category } from '@/types'
import { Button } from './ui/button'

interface ProductFiltersProps {
  categories: Category[]
  currentCategoryId?: string
  currentSort?: string
  total: number
  showing: number
}

export function ProductFilters({ categories, currentCategoryId, currentSort, total, showing }: ProductFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  const [isOpen, setIsOpen] = useState(false)
  
  const updateQuery = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString())
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })
    
    // Reset to page 1 when filter changes
    params.delete('page')
    router.push(`${pathname}?${params.toString()}`)
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateQuery({ sort: e.target.value })
  }

  const handleCategoryChange = (categoryId: string) => {
    updateQuery({ category: categoryId === currentCategoryId ? undefined : categoryId })
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-gray-100 shadow-sm p-4 rounded-xl mb-10 gap-4">
        <p className="text-sm text-gray-500 font-medium">
          Hiển thị <span className="text-gray-900 font-semibold">{showing}</span> / {total} sản phẩm
        </p>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button 
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg border border-gray-200 w-full sm:w-auto justify-center transition-colors"
          >
            <SlidersHorizontal className="h-4 w-4" /> Bộ lọc
          </button>
          
          <div className="relative w-full sm:w-auto shrink-0">
            <select 
              value={currentSort || ''}
              onChange={handleSortChange}
              className="appearance-none bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm w-full cursor-pointer"
            >
              <option value="">Sắp xếp Mặc định</option>
              <option value="newest">Mới nhất</option>
              <option value="price_asc">Giá: Thấp đến Cao</option>
              <option value="price_desc">Giá: Cao đến Thấp</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Sidebar/Overlay */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-100 transition-opacity" 
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white z-110 shadow-2xl p-6 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
              <h2 className="text-xl font-serif font-bold">Bộ lọc sản phẩm</h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Danh mục</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategoryChange('')}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      !currentCategoryId ? 'bg-amber-50 text-amber-700' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tất cả sản phẩm
                    {!currentCategoryId && <Check className="h-4 w-4" />}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        currentCategoryId === cat.id ? 'bg-amber-50 text-amber-700' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {cat.name}
                      {currentCategoryId === cat.id && <Check className="h-4 w-4" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Khoảng giá</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-gray-400 font-bold">Từ</label>
                    <input 
                      type="number" 
                      placeholder="0"
                      className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                      onBlur={(e) => updateQuery({ minPrice: e.target.value || undefined })}
                      defaultValue={searchParams.get('minPrice') || ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-gray-400 font-bold">Đến</label>
                    <input 
                      type="number" 
                      placeholder="+"
                      className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                      onBlur={(e) => updateQuery({ maxPrice: e.target.value || undefined })}
                      defaultValue={searchParams.get('maxPrice') || ''}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 mt-auto">
              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  onClick={() => {
                    router.push(pathname)
                    setIsOpen(false)
                  }}
                  className="flex-1 h-12 rounded-xl"
                >
                  Xóa hết
                </Button>
                <Button 
                  onClick={() => setIsOpen(false)}
                  className="flex-1 bg-gray-900 text-white hover:bg-black h-12 rounded-xl"
                >
                  Lưu
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
