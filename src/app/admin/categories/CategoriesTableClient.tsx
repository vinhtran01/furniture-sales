'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Edit, Trash, FolderTree, Search, Plus, ArrowRight } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { CategoryModal } from '@/components/admin/CategoryModal'
import { deleteCategory } from '@/actions/categories'
import Link from 'next/link'

export function CategoriesTableClient({ initialCategories }: { initialCategories: any[] }) {
  const [categories, setCategories] = useState(initialCategories)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.slug.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEdit = (category: any) => {
    setEditingCategory(category)
    setIsModalOpen(true)
  }

  const handleAddNew = () => {
    setEditingCategory(null)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Bạn có chắc chắn muốn xóa danh mục "${name}"?`)) {
      const result = await deleteCategory(id)
      if (result.success) {
        setCategories(prev => prev.filter(c => c.id !== id))
      } else {
        alert(result.error)
      }
    }
  }

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Quản Lý Danh Mục</h1>
          <p className="text-gray-500">Tổ chức sản phẩm theo từng nhóm không gian và công năng.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-amber-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-md hover:bg-amber-700 transition"
        >
          <Plus className="h-5 w-5" /> Thêm Danh Mục Mới
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Tìm danh mục..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-500">
                <thead className="bg-gray-50 text-gray-700 uppercase font-semibold border-b border-gray-100 text-xs">
                  <tr>
                    <th className="px-6 py-4">Hình ảnh</th>
                    <th className="px-6 py-4">Tên Danh Mục</th>
                    <th className="px-6 py-4">Slug</th>
                    <th className="px-6 py-4">Sản Phẩm</th>
                    <th className="px-6 py-4 text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredCategories.map((cat: any) => (
                    <tr key={cat.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="relative h-12 w-12 rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
                          {cat.image ? (
                            <Image src={cat.image} alt={cat.name} fill className="object-cover" />
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <FolderTree className="h-5 w-5 text-gray-300" />
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{cat.name}</div>
                        {cat.parentId && (
                          <div className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mt-0.5">Danh mục con</div>
                        )}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs">{cat.slug}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {cat._count?.products || 0} SP
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(cat)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(cat.id, cat.name)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredCategories.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">
                        Không tìm thấy danh mục nào.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-serif font-bold text-gray-900 mb-4">Thống kê nhanh</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span className="text-gray-500 font-medium">Tổng danh mục:</span>
                <span className="font-bold text-gray-900">{categories.length}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span className="text-gray-500 font-medium">Danh mục cha:</span>
                <span className="font-bold text-gray-900">{categories.filter((c: any) => !c.parentId).length}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 font-medium">Danh mục con:</span>
                <span className="font-bold text-gray-900">{categories.filter((c: any) => c.parentId).length}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-xl">
            <h3 className="text-lg font-serif font-bold mb-3 italic">Gợi ý thiết kế</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed font-light">
              Tên danh mục nên ngắn gọn (2-3 từ) và dễ hiểu. Sử dụng hình ảnh không gian thật thay vì ảnh sản phẩm đơn lẻ.
            </p>
            <Link href="/categories" target="_blank" className="inline-flex items-center gap-2 text-amber-500 font-semibold text-sm hover:text-amber-400 transition-colors">
              Xem trang danh mục <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <CategoryModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          // Rough reload for simplicity
          window.location.reload()
        }}
        category={editingCategory}
      />
    </>
  )
}
