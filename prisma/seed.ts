import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.productImage.deleteMany({})
  await prisma.productVariant.deleteMany({})
  await prisma.product.deleteMany({})
  await prisma.category.deleteMany({})
  await prisma.user.deleteMany({})

  console.log('Seeding users...')
  const adminPassword = await require('bcryptjs').hash('admin123', 12)
  await prisma.user.create({
    data: {
      email: 'admin@goviet.vn',
      name: 'Quản Trị Viên',
      password: adminPassword,
      role: 'ADMIN'
    }
  })

  console.log('Seeding categories...')
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Phòng Khách',
        slug: 'phong-khach',
        description: 'Trung tâm của ngôi nhà với những thiết kế sofa và bàn trà tinh tế.',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Phòng Ngủ',
        slug: 'phong-ngu',
        description: 'Không gian nghỉ ngơi yên tĩnh với các mẫu giường gỗ phong cách tối giản.',
        image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Phòng Ăn',
        slug: 'phong-an',
        description: 'Nơi sum vầy với những bộ bàn ghế ăn gỗ sồi ấm cúng.',
        image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=1200'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Phòng Làm Việc',
        slug: 'phong-lam-viec',
        description: 'Tăng cường sự tập trung với bàn làm việc gỗ tự nhiên đẳng cấp.',
        image: 'https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?q=80&w=1200'
      }
    })
  ])

  console.log('Seeding products...')
  const pkId = categories.find(c => c.slug === 'phong-khach')?.id || ''
  const pnId = categories.find(c => c.slug === 'phong-ngu')?.id || ''
  const paId = categories.find(c => c.slug === 'phong-an')?.id || ''

  await prisma.product.create({
    data: {
      name: 'Ghế Bành Sofa Scandinavian',
      slug: 'ghe-banh-sofa-scandinavian',
      description: 'Thiết kế ghế bành mang đậm phong cách Bắc Âu với khung gỗ sồi tự nhiên và đệm nỉ cao cấp. Mang lại sự thoải mái tối đa cho không gian đọc sách hoặc thư giãn.',
      price: 4500000,
      stock: 15,
      sku: 'PK-SOFA-001',
      categoryId: pkId,
      isFeatured: true,
      material: 'Gỗ Sồi, Vải Nỉ',
      dimensions: '80x85x90 cm',
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200', isPrimary: true, order: 0 }
        ]
      }
    }
  })

  await prisma.product.create({
    data: {
      name: 'Bàn Ăn Gỗ Sồi Nguyên Khối',
      slug: 'ban-an-go-soi-nguyen-khoi',
      description: 'Bàn ăn 6 ghế chế tác từ gỗ sồi tự nhiên nguyên khối. Vân gỗ uốn lượn tự nhiên, bề mặt xử lý mịn màng chống thấm nước.',
      price: 12500000,
      stock: 5,
      sku: 'PA-TABLE-002',
      categoryId: paId,
      isFeatured: true,
      material: 'Gỗ Sồi Nga',
      dimensions: '180x90x75 cm',
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=1200', isPrimary: true, order: 0 }
        ]
      }
    }
  })

  await prisma.product.create({
    data: {
      name: 'Giường Ngủ Kyoto Minimalist',
      slug: 'giuong-ngu-kyoto-minimalist',
      description: 'Cảm hứng từ phong cách tối giản Nhật Bản. Giường gỗ Walnut (Óc chó) với thiết kế không chân hiện đại, tạo cảm giác không gian rộng mở.',
      price: 18000000,
      comparePrice: 22000000,
      stock: 8,
      sku: 'PN-BED-003',
      categoryId: pnId,
      isFeatured: true,
      material: 'Gỗ Óc Chó',
      dimensions: '180x200 cm',
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200', isPrimary: true, order: 0 }
        ]
      }
    }
  })

  await prisma.product.create({
    data: {
      name: 'Kệ TV Hiện Đại Scandinavian',
      slug: 'ke-tv-hien-dai',
      description: 'Kệ TV phối màu gỗ tự nhiên và trắng tinh khôi. Nhiều ngăn kéo tiện lợi cho các thiết bị công nghệ.',
      price: 6800000,
      stock: 20,
      sku: 'PK-TV-004',
      categoryId: pkId,
      isFeatured: false,
      material: 'Gỗ MDF Cao Cấp, Chân Gỗ Sồi',
      dimensions: '160x40x45 cm',
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200', isPrimary: true, order: 0 }
        ]
      }
    }
  })

  console.log('Seeding finished!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
