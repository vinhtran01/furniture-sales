import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { randomUUID } from 'crypto'

export async function saveFile(file: File, folder: string = 'uploads'): Promise<string> {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // Ensure directory exists
  const relativeDir = join('public', folder)
  const uploadDir = join(process.cwd(), relativeDir)
  
  try {
    await mkdir(uploadDir, { recursive: true })
  } catch (err) {
    // Ignore if directory already exists
  }

  // Generate unique filename
  const ext = file.name.split('.').pop()
  const filename = `${randomUUID()}.${ext}`
  const path = join(uploadDir, filename)

  await writeFile(path, buffer)
  
  // Return public URL path
  return `/${folder}/${filename}`
}
