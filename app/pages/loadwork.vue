<template>
  <div class="file-manager-page">
    <main class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
      
      <nav class="space-y-2">
        <NuxtLink to="/" class="nav block cursor-pointer group bg-[var(--bg-card)] hover:bg-[#e85a4f]/10 p-3 rounded-xl border border-[var(--border-color)] shadow-sm transition-all" id="homeNav">
          <div class="nav-menu flex items-center gap-3">
            <img class="icon-small theme-icon w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" src="/icons/home_8396590.png" alt="Home">
            <h3 class="font-medium text-[var(--text-main)] group-hover:text-[#e85a4f] transition-colors">Главная</h3>
          </div>
        </NuxtLink>

        <div class="nav cursor-pointer group bg-[var(--bg-card)] hover:bg-[#e85a4f]/10 p-3 rounded-xl border border-[var(--border-color)] shadow-sm transition-all" id="navigationNav">
          <div class="nav-menu flex items-center gap-3">
            <img class="icon-small theme-icon w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" src="/icons/magnification_8396560.png" alt="Search">
            <h3 class="font-medium text-[var(--text-main)] group-hover:text-[#e85a4f] transition-colors">Навигация</h3>
          </div>
        </div>

        <div class="nav bg-[var(--bg-card)] p-3 rounded-xl border border-[var(--border-color)] shadow-sm transition-colors" id="libraryNav">
          <div class="nav-menu flex items-center gap-3 border-b border-[var(--border-color)] pb-2 mb-2">
            <img class="icon-small theme-icon w-5 h-5 opacity-70" src="/icons/book_4855350.png" alt="Library">
            <h3 class="font-medium text-[var(--text-main)]">Библиотека</h3>
          </div>
          <div class="nav-submenu">
            <ul class="nav-list space-y-1 text-sm text-[var(--text-muted)] pl-8 list-none">
            <li>
              <NuxtLink to="/library" class="block hover:text-[#e85a4f] cursor-pointer py-1 transition-colors">
                Ваши публикации
              </NuxtLink>
            </li>
            <li class="text-[#e85a4f] font-semibold py-1">Загрузить материал</li>
            </ul>
          </div>
        </div>
      </nav>

      <article class="space-y-6">
        <div class="article-part bg-gradient-to-r from-[#e85a4f] to-[#e98074] p-6 rounded-2xl shadow-md text-white">
          <div class="article-subpart">
            <div class="article-header flex justify-between items-center">
              <h1 class="text-2xl font-bold tracking-tight">Загрузить новую работу</h1>
              <img class="icon-small w-8 h-8 brightness-0 invert" src="/icons/document_4941734.png" alt="Doc">
            </div>
          </div>
        </div>

        <!-- Форма загрузки -->
        <form @submit.prevent="uploadWork" class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] shadow-sm overflow-hidden p-6 space-y-6 transition-colors">
          <div class="article-part space-y-3">
            <div class="article-subpart">
              <h3 class="article-subheader text-lg font-bold text-[var(--text-main)] border-l-4 border-[#e85a4f] pl-3">Загрузить файл</h3>
            </div>
            <div class="article-subpart">
              <div class="upload-form">
                <div class="form-group">
                  <label for="file-input" class="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[var(--border-color)] rounded-xl cursor-pointer bg-[var(--bg-input)] hover:bg-[#e85a4f]/5 hover:border-[#e85a4f] transition-all group">
                    <div class="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                      <p class="mb-2 text-sm text-[var(--text-muted)] font-medium group-hover:text-[#e85a4f]">
                        <span v-if="!selectedFile">Нажмите, чтобы выбрать файл</span>
                        <span v-else class="text-[#e85a4f] font-bold">Выбран: {{ selectedFile.name }}</span>
                      </p>
                      <p class="text-xs text-[var(--text-muted)] opacity-80">Любые учебные материалы, курсовые, методички</p>
                    </div>
                    <input ref="fileInputRef" type="file" id="file-input" class="hidden" @change="onFileChange" accept="*" />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="article-part space-y-3 pt-4 border-t border-[var(--border-color)]">
            <div class="article-subpart">
              <h3 class="article-subheader text-lg font-bold text-[var(--text-main)] border-l-4 border-[#e85a4f] pl-3">Задать данные</h3>
            </div>

            <div class="article-subpart space-y-3">
              <input 
                v-model="form.title" 
                class="navigation-input w-full px-4 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] focus:bg-[var(--bg-card)] transition-all text-sm" 
                type="text" 
                placeholder="Название работы (например: Конспект по высшей математике)" 
                required
              >

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-3">
                  <input v-model="form.author" class="navigation-input w-full px-4 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] focus:bg-[var(--bg-card)] transition-all text-sm" type="text" placeholder="Автор">
                  <input v-model="form.publisher" class="navigation-input w-full px-4 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] focus:bg-[var(--bg-card)] transition-all text-sm" type="text" placeholder="Издатель">
                </div>
                <div class="space-y-3">
                  <input v-model="form.year" class="navigation-input w-full px-4 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] focus:bg-[var(--bg-card)] transition-all text-sm" type="text" placeholder="Год выпуска">
                  <input v-model="form.subject" class="navigation-input w-full px-4 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] focus:bg-[var(--bg-card)] transition-all text-sm" type="text" placeholder="Предмет">
                </div>
              </div>
            </div>
          </div>

          <!-- Статус отправки -->
          <div v-if="statusMessage" :class="isError ? 'text-red-500 bg-[var(--danger-bg)]' : 'text-emerald-500 bg-emerald-500/10'" class="px-4 py-2.5 rounded-xl text-sm font-medium">
            {{ statusMessage }}
          </div>

          <div class="pt-4 border-t border-[var(--border-color)]">
            <button 
              type="submit" 
              :disabled="!selectedFile || !form.title || isUploading" 
              class="btn btn-upload w-full bg-[#e85a4f] text-white font-semibold py-3 px-6 rounded-xl hover:bg-[#d64f45] active:scale-[0.99] disabled:bg-[var(--border-color)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed transition-all shadow-sm cursor-pointer"
            >
              {{ isUploading ? 'Загрузка в облако...' : 'Опубликовать на HintBook' }}
            </button>
          </div>
        </form>

        <!-- Список работ из базы данных -->
        <div class="article-part bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] shadow-sm p-6 space-y-4 transition-colors">
          <div class="article-subpart flex justify-between items-center">
            <h3 class="article-subheader text-lg font-bold text-[var(--text-main)] border-l-4 border-[#e85a4f] pl-3">Уже загруженные публикации</h3>
            <span v-if="pending" class="text-xs text-[var(--text-muted)]">Загрузка списка...</span>
          </div>

          <div v-if="!works || works.length === 0" class="text-sm text-[var(--text-muted)] py-4 text-center">
            Пока нет загруженных работ. Станьте первым!
          </div>

          <ul v-else class="files-list divide-y divide-[var(--border-color)]">
            <li v-for="work in works" :key="work.id" class="file-item py-3.5 flex justify-between items-center gap-4 first:pt-0 last:pb-0">
              <div class="file-info flex flex-col">
                <a 
                  :href="work.fileUrl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="filename text-sm font-semibold text-[var(--text-main)] hover:text-[#e85a4f] cursor-pointer transition-colors"
                >
                  {{ work.title || work.fileName || 'Без названия' }}
                </a>
                <span class="uploaded-at text-xs text-[var(--text-muted)] mt-0.5">
                  Файл: {{ work.fileName }}
                  <template v-if="work.author"> • Автор: {{ work.author }}</template>
                  <template v-if="work.subject"> • Предмет: {{ work.subject }}</template>
                </span>
              </div>
              
              <a 
                v-if="work.fileUrl"
                :href="work.fileUrl" 
                target="_blank"
                class="text-xs font-semibold text-[#e85a4f] bg-[#e85a4f]/10 hover:bg-[#e85a4f]/20 px-3 py-1.5 rounded-lg transition-colors"
              >
                Скачать
              </a>
            </li>
          </ul>
        </div>
      </article>
    </main>
  </div>
</template>


<script setup lang="ts">
const selectedFile = ref<File | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null)
const isUploading = ref(false)
const statusMessage = ref('')
const isError = ref(false)

const form = reactive({
  title: '',
  author: '',
  publisher: '',
  year: '',
  subject: ''
})

const { data: works, pending, refresh } = await useFetch<any[]>('/api/works', {
  default: () => []
})

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0] ?? null
    statusMessage.value = ''
  }
}

const uploadWork = async () => {
  if (!selectedFile.value || !form.title) return

  isUploading.value = true
  statusMessage.value = ''
  isError.value = false

  try {
    const formData = new FormData()
    formData.append('file', selectedFile.value)
    formData.append('title', form.title)
    formData.append('author', form.author)
    formData.append('publisher', form.publisher)
    formData.append('year', form.year)
    formData.append('subject', form.subject)

    await $fetch('/api/upload', {
      method: 'POST',
      body: formData
    })

    selectedFile.value = null
    if (fileInputRef.value) fileInputRef.value.value = ''
    form.title = ''
    form.author = ''
    form.publisher = ''
    form.year = ''
    form.subject = ''

    statusMessage.value = 'Материал успешно загружен в Yandex Cloud и добавлен в базу!'
    await refresh()
  } catch (err: any) {
    isError.value = true
    statusMessage.value = err?.data?.statusMessage || err?.message || 'Ошибка при загрузке файла на сервер'
  } finally {
    isUploading.value = false
  }
}
</script>
