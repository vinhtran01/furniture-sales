'use server'

import { prisma } from '@/lib/prisma'
import { hashPassword, verifyPassword, generateToken, setAuthCookie, clearAuthCookie, getSession } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function registerUser(data: {
  name: string
  email: string
  password: string
  phone?: string
}) {
  try {
    const existing = await prisma.user.findUnique({ where: { email: data.email } })
    if (existing) {
      return { success: false, error: 'Email đã được sử dụng' }
    }
    const hashedPassword = await hashPassword(data.password)
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        phone: data.phone,
      },
    })
    const token = generateToken({ userId: user.id, email: user.email, role: user.role })
    await setAuthCookie(token)
    return { success: true, data: { id: user.id, email: user.email, name: user.name } }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra. Vui lòng thử lại.' }
  }
}

export async function loginUser(data: { email: string; password: string }) {
  try {
    const user = await prisma.user.findUnique({ where: { email: data.email } })
    if (!user || !user.password) {
      return { success: false, error: 'Email hoặc mật khẩu không đúng' }
    }
    const valid = await verifyPassword(data.password, user.password)
    if (!valid) {
      return { success: false, error: 'Email hoặc mật khẩu không đúng' }
    }
    const token = generateToken({ userId: user.id, email: user.email, role: user.role })
    await setAuthCookie(token)
    return {
      success: true,
      data: { id: user.id, email: user.email, name: user.name, role: user.role },
    }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra. Vui lòng thử lại.' }
  }
}

export async function logoutUser() {
  await clearAuthCookie()
  return { success: true }
}

export async function updateProfile(data: {
  name?: string
  phone?: string
  address?: string
  city?: string
}) {
  const session = await getSession()
  if (!session) return { success: false, error: 'Chưa đăng nhập' }

  try {
    await prisma.user.update({
      where: { id: session.id },
      data,
    })
    revalidatePath('/account')
    return { success: true, message: 'Cập nhật thành công' }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra' }
  }
}

export async function changePassword(data: { currentPassword: string; newPassword: string }) {
  const session = await getSession()
  if (!session) return { success: false, error: 'Chưa đăng nhập' }

  try {
    const user = await prisma.user.findUnique({ where: { id: session.id } })
    if (!user?.password) return { success: false, error: 'Không tìm thấy người dùng' }

    const valid = await verifyPassword(data.currentPassword, user.password)
    if (!valid) return { success: false, error: 'Mật khẩu hiện tại không đúng' }

    const hashed = await hashPassword(data.newPassword)
    await prisma.user.update({ where: { id: session.id }, data: { password: hashed } })
    return { success: true, message: 'Đổi mật khẩu thành công' }
  } catch {
    return { success: false, error: 'Đã có lỗi xảy ra' }
  }
}

// FormData Wrappers for App Router Forms
export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) return { error: 'Vui lòng nhập đầy đủ thông tin' }
  
  const result = await loginUser({ email, password })
  if (!result.success) return { error: result.error }
  
  return { success: true }
}

export async function register(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const phone = formData.get('phone') as string
  const address = formData.get('address') as string

  if (!name || !email || !password) return { error: 'Vui lòng điền các trường bắt buộc' }
  
  const result = await registerUser({ name, email, password, phone })
  if (!result.success) return { error: result.error }
  
  if (address) {
    await updateProfile({ address })
  }
  
  return { success: true }
}
export async function socialAuth(data: {
  email: string
  name: string
  provider: string
  providerId: string
  image?: string
}) {
  try {
    // 1. Check if user exists with this provider
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { provider: data.provider, providerId: data.providerId },
          { email: data.email }
        ]
      }
    })

    if (user) {
      // Update provider info if not set
      if (!user.provider) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { 
            provider: data.provider, 
            providerId: data.providerId 
          }
        })
      }
    } else {
      // 2. Create new user
      user = await prisma.user.create({
        data: {
          email: data.email,
          name: data.name,
          provider: data.provider,
          providerId: data.providerId,
          role: 'USER'
        }
      })
    }

    // 3. Set session
    const token = generateToken({ userId: user.id, email: user.email, role: user.role })
    await setAuthCookie(token)

    return { success: true, data: { id: user.id, email: user.email, name: user.name, role: user.role } }
  } catch (error) {
    console.error('Social auth error:', error)
    return { success: false, error: 'Đăng nhập không thành công' }
  }
}
