<template>
  <div class="library-page min-h-[calc(100vh-80px)]">
    <main class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
      
      <nav class="space-y-2">
        <NuxtLink to="/" class="nav block cursor-pointer group bg-[var(--bg-card)] hover:bg-[#e85a4f]/10 p-3 rounded-xl border border-[var(--border-color)] shadow-sm transition-all">
          <div class="nav-menu flex items-center gap-3">
            <img class="icon-small theme-icon w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" src="/icons/home_8396590.png" alt="Home">
            <h3 class="font-medium text-[var(--text-main)] group-hover:text-[#e85a4f] transition-colors">Главная</h3>
          </div>
        </NuxtLink>

        <div class="nav bg-[var(--bg-card)] p-3 rounded-xl border border-[var(--border-color)] shadow-sm transition-colors">
          <div class="nav-menu flex items-center gap-3 border-b border-[var(--border-color)] pb-2 mb-2">
            <img class="icon-small theme-icon w-5 h-5 opacity-70" src="/icons/book_4855350.png" alt="Library">
            <h3 class="font-medium text-[var(--text-main)]">Библиотека</h3>
          </div>
          <div class="nav-submenu">
            <ul class="nav-list space-y-1 text-sm text-[var(--text-muted)] pl-8 list-none">
              <li class="text-[#e85a4f] font-semibold py-1">Все материалы</li>
              <li>
                <NuxtLink to="/loadwork" class="block hover:text-[#e85a4f] py-1 transition-colors">
                  Загрузить материал
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <!-- Основной контент -->
      <article class="space-y-6">
        <!-- Баннер -->
        <div class="bg-gradient-to-r from-[#e85a4f] to-[#e98074] p-6 rounded-2xl shadow-md text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 class="text-2xl font-bold tracking-tight">Библиотека материалов</h1>
            <p class="text-sm text-white/90 mt-1">Конспекты, лабораторные и методички студентов</p>
          </div>
          <NuxtLink 
            to="/loadwork" 
            class="bg-white text-[#e85a4f] font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-white/90 transition-all shadow-sm shrink-0"
          >
            + Загрузить работу
          </NuxtLink>
        </div>

        <!-- Панель поиска и фильтрации -->
        <div class="bg-[var(--bg-card)] p-4 rounded-2xl border border-[var(--border-color)] shadow-sm grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-3">
          <div class="relative">
            <input 
              v-model="searchQuery" 
              type="text" 
              placeholder="Поиск по названию, автору или файлу..." 
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] text-sm transition-colors"
            >
            <img class="theme-icon w-4 h-4 opacity-50 absolute left-3.5 top-3" src="/icons/magnification_8396560.png" alt="">
          </div>

          <select 
            v-model="selectedSubject" 
            class="px-3 py-2.5 rounded-xl bg-[var(--bg-input)] text-[var(--text-main)] border border-[var(--border-color)] focus:outline-none focus:border-[#e85a4f] text-sm cursor-pointer transition-colors"
          >
            <option value="">Все предметы</option>
            <option v-for="subj in availableSubjects" :key="subj" :value="subj">
              {{ subj }}
            </option>
          </select>
        </div>

        <!-- Состояние загрузки -->
        <div v-if="pending" class="text-center py-12 text-[var(--text-muted)]">
          Загрузка материалов...
        </div>

        <!-- Пустой результат -->
        <div v-else-if="filteredWorks.length === 0" class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-10 text-center space-y-3">
          <p class="text-[var(--text-main)] font-semibold">Материалы не найдены</p>
          <p class="text-sm text-[var(--text-muted)]">
            {{ works?.length === 0 ? 'В библиотеке пока нет ни одной работы.' : 'Попробуйте изменить запрос или сбросить фильтр.' }}
          </p>
          <div class="pt-2">
            <NuxtLink to="/loadwork" class="inline-block text-sm font-semibold text-[#e85a4f] hover:underline">
              Перейти к загрузке →
            </NuxtLink>
          </div>
        </div>

        <!-- Сетка карточек с работами -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div 
            v-for="work in filteredWorks" 
            :key="work.id" 
            class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5 shadow-sm hover:border-[#e85a4f] transition-all flex flex-col justify-between gap-4 group"
          >
            <div class="space-y-2">
              <div class="flex items-start justify-between gap-2">
                <span v-if="work.subject" class="inline-block text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#e85a4f]/10 text-[#e85a4f]">
                  {{ work.subject }}
                </span>
                <span v-else class="inline-block text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-muted)]">
                  Материал
                </span>
                <span v-if="work.year" class="text-xs text-[var(--text-muted)]">{{ work.year }} г.</span>
              </div>

              <NuxtLink 
                :to="`/work/${work.id}`" 
                class="block text-base font-bold text-[var(--text-main)] group-hover:text-[#e85a4f] leading-snug transition-colors"
              >
                {{ work.title || work.fileName }}
              </NuxtLink>

              <div class="text-xs text-[var(--text-muted)] space-y-1 pt-1">
                <p v-if="work.author">Автор: <span class="text-[var(--text-main)]">{{ work.author }}</span></p>
                <p v-if="work.publisher">Издатель: {{ work.publisher }}</p>
                <p class="truncate" :title="work.fileName">Файл: {{ work.fileName }}</p>
              </div>
            </div>

            <!-- Нижняя панель действий карточки -->
            <div class="pt-3 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
              <NuxtLink 
                :to="`/work/${work.id}`" 
                class="text-xs font-semibold text-[#e85a4f] hover:underline transition-colors"
              >
                Открыть работу →
              </NuxtLink>
              <a 
                :href="work.fileUrl" 
                :download="work.fileName"
                class="text-xs font-semibold bg-[var(--bg-input)] text-[var(--text-main)] hover:border-[#e85a4f] border border-[var(--border-color)] px-3 py-1.5 rounded-lg transition-colors"
              >
                Скачать
              </a>
            </div>
          </div>
        </div>
      </article>

    </main>
  </div>
</template>

<script setup lang="ts">
const searchQuery = ref('')
const selectedSubject = ref('')

const { data: works, pending } = await useFetch<any[]>('/api/works', {
  default: () => []
})

const availableSubjects = computed(() => {
  const subjects = (works.value || [])
    .map(w => w.subject?.trim())
    .filter((s): s is string => Boolean(s))
  return [...new Set(subjects)]
})

const filteredWorks = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return (works.value || []).filter((work) => {
    const matchesSubject = !selectedSubject.value || work.subject?.trim() === selectedSubject.value
    const matchesQuery = !q ||
      work.title?.toLowerCase().includes(q) ||
      work.author?.toLowerCase().includes(q) ||
      work.fileName?.toLowerCase().includes(q) ||
      work.subject?.toLowerCase().includes(q)

    return matchesSubject && matchesQuery
  })
})
</script>
