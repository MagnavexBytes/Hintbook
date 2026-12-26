import { writeFile, readFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

export default defineEventHandler(async (event) => {
  try {
    const formData = await readMultipartFormData(event)
    if (!formData) {
      throw createError({ statusCode: 400, statusMessage: 'Данные формы пусты' })
    }

    const fileData = formData.find(item => item.name === 'file')
    const titleData = formData.find(item => item.name === 'title')
    const authorData = formData.find(item => item.name === 'author')
    const publisherData = formData.find(item => item.name === 'publisher')
    const yearData = formData.find(item => item.name === 'year')
    const subjectData = formData.find(item => item.name === 'subject')

    if (!fileData || !fileData.filename || !titleData) {
      throw createError({ statusCode: 400, statusMessage: 'Отсутствует файл или название работы' })
    }

    const title = titleData.data.toString('utf-8').trim()
    if (!title) {
      throw createError({ statusCode: 400, statusMessage: 'Введите название работы' })
    }

    // 1. Сохраняем сам файл в public/uploads/
    const ext = fileData.filename.split('.').pop() || 'bin'
    const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`

    const uploadDir = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadDir, { recursive: true })
    await writeFile(join(uploadDir, uniqueFileName), fileData.data)

    const fileUrl = `/uploads/${uniqueFileName}`

    // 2. Читаем текущий локальный список работ из server/data/works.json
    const dataDir = join(process.cwd(), 'server', 'data')
    const dbFilePath = join(dataDir, 'works.json')
    await mkdir(dataDir, { recursive: true })

    let worksList: any[] = []
    try {
      const raw = await readFile(dbFilePath, 'utf-8')
      worksList = JSON.parse(raw)
    } catch {
      worksList = []
    }

    // 3. Добавляем новую работу и сохраняем JSON
    const newWork = {
      id: Date.now(),
      title,
      fileName: fileData.filename,
      fileUrl,
      author: authorData?.data.toString('utf-8').trim() || '',
      publisher: publisherData?.data.toString('utf-8').trim() || '',
      year: yearData?.data.toString('utf-8').trim() || '',
      subject: subjectData?.data.toString('utf-8').trim() || '',
      createdAt: new Date().toISOString()
    }

    worksList.unshift(newWork)
    await writeFile(dbFilePath, JSON.stringify(worksList, null, 2), 'utf-8')

    return { success: true, work: newWork }
  } catch (error: any) {
    console.error('Ошибка при локальной загрузке:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || error.message || 'Ошибка сохранения файла'
    })
  }
})
