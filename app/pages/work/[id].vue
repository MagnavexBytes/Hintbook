<template>
  <div class="work-viewer-page min-h-[calc(100vh-80px)]">
    <main class="max-w-6xl mx-auto px-4 py-6 space-y-6">
      
      <div class="flex flex-wrap items-center justify-between gap-4">
        <NuxtLink 
          to="/library" 
          class="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[#e85a4f] transition-colors"
        >
          <span>←</span>
          <span>Назад в библиотеку</span>
        </NuxtLink>

        <div v-if="work" class="flex items-center gap-3">
          <a 
            :href="work.fileUrl" 
            target="_blank" 
            rel="noopener noreferrer"
            class="px-3.5 py-2 rounded-xl border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] hover:border-[#e85a4f] transition-colors"
          >
            Открыть в новой вкладке ↗
          </a>
          <a 
            :href="work.fileUrl" 
            :download="work.fileName"
            class="px-4 py-2 rounded-xl bg-[#e85a4f] text-white text-xs font-semibold hover:bg-[#d64f45] transition-colors shadow-sm"
          >
            Скачать файл
          </a>
        </div>
      </div>

      <div v-if="pending" class="text-center py-20 text-[var(--text-muted)]">
        Загрузка документа...
      </div>

      <div v-else-if="!work" class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-12 text-center space-y-3">
        <h2 class="text-xl font-bold text-[var(--text-main)]">Работа не найдена</h2>
        <p class="text-sm text-[var(--text-muted)]">Возможно, материал был удалён или ссылка устарела.</p>
        <div class="pt-2">
          <NuxtLink to="/library" class="text-sm font-semibold text-[#e85a4f] hover:underline">
            Вернуться к списку материалов
          </NuxtLink>
        </div>
      </div>

      <template v-else>
        <div class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span v-if="work.subject" class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#e85a4f]/10 text-[#e85a4f]">
              {{ work.subject }}
            </span>
            <span v-if="work.year" class="text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-muted)]">
              {{ work.year }} г.
            </span>
            <span class="text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-muted)] font-mono">
              {{ fileExtension.toUpperCase() }}
            </span>
          </div>

          <h1 class="text-2xl font-bold text-[var(--text-main)]">
            {{ work.title || work.fileName }}
          </h1>

          <div class="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[var(--text-muted)] pt-1">
            <span v-if="work.author">Автор: <strong class="text-[var(--text-main)] font-medium">{{ work.author }}</strong></span>
            <span v-if="work.publisher">Издатель: <strong class="text-[var(--text-main)] font-medium">{{ work.publisher }}</strong></span>
            <span>Исходный файл: {{ work.fileName }}</span>
          </div>
        </div>

        <div class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] shadow-sm overflow-hidden">
          <iframe 
            v-if="fileExtension === 'pdf'" 
            :src="work.fileUrl" 
            class="w-full h-[78vh] border-0"
            title="Просмотр PDF документа"
          />

          <div v-else-if="['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(fileExtension)" class="p-6 flex justify-center bg-[var(--bg-input)]">
            <img :src="work.fileUrl" :alt="work.title" class="max-h-[78vh] w-auto rounded-lg object-contain shadow-md">
          </div>

          <iframe 
            v-else-if="['txt', 'md'].includes(fileExtension)" 
            :src="work.fileUrl" 
            class="w-full h-[65vh] border-0 bg-white p-4"
            title="Просмотр текстового файла"
          />

          <div v-else class="p-12 text-center space-y-4">
            <div class="w-14 h-14 mx-auto rounded-2xl bg-[#e85a4f]/10 text-[#e85a4f] flex items-center justify-center text-2xl font-bold">
              
            </div>
            <div class="space-y-1">
              <h3 class="text-base font-bold text-[var(--text-main)]">
                Предпросмотр для формата .{{ fileExtension }} недоступен в браузере
              </h3>
              <p class="text-xs text-[var(--text-muted)] max-w-md mx-auto">
                Вы можете скачать файл на устройство, чтобы открыть его в Microsoft Word, PowerPoint или другой программе.
              </p>
            </div>
            <div class="pt-2">
              <a 
                :href="work.fileUrl" 
                :download="work.fileName"
                class="inline-block px-6 py-2.5 rounded-xl bg-[#e85a4f] text-white text-sm font-semibold hover:bg-[#d64f45] transition-colors shadow-sm"
              >
                Скачать {{ work.fileName }}
              </a>
            </div>
          </div>
        </div>
      </template>

    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const workId = computed(() => String(route.params.id))

const { data: works, pending } = await useFetch<any[]>('/api/works', {
  default: () => []
})

const work = computed(() => {
  return (works.value || []).find(item => String(item.id) === workId.value)
})

const fileExtension = computed(() => {
  const name = work.value?.fileName || work.value?.fileUrl || ''
  return name.split('.').pop()?.toLowerCase() || ''
})
</script>
