import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export default defineEventHandler(async () => {
  try {
    const dbFilePath = join(process.cwd(), 'server', 'data', 'works.json')
    const raw = await readFile(dbFilePath, 'utf-8')
    return JSON.parse(raw)
  } catch {
    // Если файл works.json ещё не создан (не было загрузок) — возвращаем пустой массив
    return []
  }
})
