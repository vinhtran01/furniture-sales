'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Mail, ShieldCheck, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { login } from '@/actions/auth'
import Image from 'next/image'

export default function AdminLoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)
    const result = await login(formData)

    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    } else {
      // Small delay to feel professional
      setTimeout(() => {
        router.push('/admin')
        router.refresh()
      }, 500)
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-stretch bg-gray-50">
      {/* Left side - Visual branding */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gray-900 justify-center items-center p-20">
        <div className="absolute inset-0 z-0 opacity-40">
           <Image 
            src="https://images.unsplash.com/photo-1581539250439-c96689b514dd?q=80&w=1500" 
            alt="Admin Background" 
            fill
            className="object-cover"
            priority
           />
        </div>
        <div className="relative z-10 max-w-lg text-center">
          <ShieldCheck className="h-20 w-20 text-amber-500 mx-auto mb-8 drop-shadow-2xl" />
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            Hệ Thống<br/>Quản Trị Trung Tâm
          </h1>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            Chỉ dành cho quản trị viên. Vui lòng đăng nhập để quản lý kho hàng, đơn hàng và các thiết lập hệ thống của Gỗ Việt.
          </p>
        </div>
        
        {/* Floating cards deco */}
        <div className="absolute top-20 -right-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 lg:px-24 py-12 bg-white">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-12">
            <span className="font-serif text-3xl font-bold tracking-tight text-gray-900">
              Gỗ Việt <span className="text-amber-600">Admin</span>
            </span>
            <h2 className="mt-8 text-3xl font-bold text-gray-900 tracking-tight">Đăng nhập Admin</h2>
            <p className="mt-2 text-gray-500 font-medium">Nhập mật khẩu quản trị để tiếp tục.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl font-bold">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 uppercase tracking-widest">
                Email Quản Trị
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="admin@goviet.vn"
                  className="pl-12 h-14 bg-gray-50 border-gray-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-amber-500/20 transition-all text-gray-900"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 uppercase tracking-widest">
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="pl-12 h-14 bg-gray-50 border-gray-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-amber-500/20 transition-all text-gray-900"
                />
              </div>
            </div>

            <div>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-14 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold tracking-widest shadow-xl shadow-gray-200 transition-all flex items-center justify-center gap-3 uppercase group"
              >
                {isLoading ? (
                  <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Truy Cập Hệ Thống
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-center text-gray-400 font-medium">
              Gặp sự cố truy cập? Liên hệ kĩ thuật: <br/> 
              <span className="text-gray-900">tech@goviet.vn</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
