<script setup lang="ts">
const colorMode = useColorMode()
const isOpen = ref(false)

const isHighContrast = useState('a11y-contrast', () => false)
const isGuideActive = useState('a11y-reading-guide', () => false)
const fontType = useState<'sans' | 'serif' | 'mono'>('a11y-font', () => 'sans')

// Применяем классы к <html>
const applySettings = () => {
  const html = document.documentElement
  html.classList.toggle('high-contrast', isHighContrast.value)
  
  html.classList.remove('font-serif', 'font-mono')
  if (fontType.value !== 'sans') {
    html.classList.add(`font-${fontType.value}`)
  }

  localStorage.setItem('hintbook-a11y', JSON.stringify({
    contrast: isHighContrast.value,
    guide: isGuideActive.value,
    font: fontType.value
  }))
}

onMounted(() => {
  const saved = localStorage.getItem('hintbook-a11y')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      isHighContrast.value = !!parsed.contrast
      isGuideActive.value = !!parsed.guide
      fontType.value = parsed.font || 'sans'
      applySettings()
    } catch {}
  }
})

const toggleContrast = () => {
  isHighContrast.value = !isHighContrast.value
  applySettings()
}

const toggleGuide = () => {
  isGuideActive.value = !isGuideActive.value
  applySettings()
}

const setFont = (type: 'sans' | 'serif' | 'mono') => {
  fontType.value = type
  applySettings()
}

const resetAll = () => {
  colorMode.preference = 'light'
  isHighContrast.value = false
  isGuideActive.value = false
  fontType.value = 'sans'
  applySettings()
}
</script>

<template>
  <div class="relative">
    <!-- Кнопка открытия панели в шапке -->
    <button 
      @click="isOpen = !isOpen" 
      type="button"
      class="px-3 py-1.5 rounded-lg border border-[var(--border-color)] text-sm font-medium text-[var(--text-main)] hover:border-[#e85a4f] transition-colors cursor-pointer flex items-center gap-2"
      title="Настройки отображения и доступности"
    >
      <span></span>
      <span class="hidden sm:inline">Вид</span>
    </button>

    <!-- Выпадающее меню -->
    <div 
      v-if="isOpen" 
      class="absolute right-0 mt-2 w-72 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xl z-50 space-y-4 text-sm"
    >
      <div class="flex justify-between items-center border-b border-[var(--border-color)] pb-2">
        <span class="font-bold text-[var(--text-main)]">Настройки просмотра</span>
        <button @click="isOpen = false" class="text-[var(--text-muted)] hover:text-[#e85a4f] cursor-pointer">✕</button>
      </div>

      <!-- Выбор темы -->
      <div class="space-y-1.5">
        <p class="text-xs font-semibold text-[var(--text-muted)]">Цветовая схема</p>
        <div class="grid grid-cols-2 gap-2">
          <button 
            @click="isHighContrast = false; colorMode.preference = 'light'; applySettings()"
            :class="!isHighContrast && colorMode.value === 'light' ? 'border-[#e85a4f] text-[#e85a4f] font-bold' : 'border-[var(--border-color)] text-[var(--text-main)]'"
            class="py-1.5 px-2 rounded-lg border text-xs cursor-pointer transition-colors"
          >
            ☀️ Светлая
          </button>
          <button 
            @click="isHighContrast = false; colorMode.preference = 'dark'; applySettings()"
            :class="!isHighContrast && colorMode.value === 'dark' ? 'border-[#e85a4f] text-[#e85a4f] font-bold' : 'border-[var(--border-color)] text-[var(--text-main)]'"
            class="py-1.5 px-2 rounded-lg border text-xs cursor-pointer transition-colors"
          >
            🌙 Тёмная
          </button>
        </div>
      </div>

      <!-- Выбор шрифта -->
      <div class="space-y-1.5">
        <p class="text-xs font-semibold text-[var(--text-muted)]">Шрифт текста</p>
        <div class="grid grid-cols-3 gap-1.5">
          <button 
            @click="setFont('sans')"
            :class="fontType === 'sans' ? 'border-[#e85a4f] text-[#e85a4f] font-bold' : 'border-[var(--border-color)] text-[var(--text-main)]'"
            class="py-1.5 px-2 rounded-lg border text-xs font-sans cursor-pointer"
          >
            Обычный
          </button>
          <button 
            @click="setFont('serif')"
            :class="fontType === 'serif' ? 'border-[#e85a4f] text-[#e85a4f] font-bold' : 'border-[var(--border-color)] text-[var(--text-main)]'"
            class="py-1.5 px-2 rounded-lg border text-xs font-serif cursor-pointer"
          >
            Засечки
          </button>
          <button 
            @click="setFont('mono')"
            :class="fontType === 'mono' ? 'border-[#e85a4f] text-[#e85a4f] font-bold' : 'border-[var(--border-color)] text-[var(--text-main)]'"
            class="py-1.5 px-2 rounded-lg border text-xs font-mono cursor-pointer"
          >
            Моно
          </button>
        </div>
      </div>

      <!-- Специальные режимы -->
      <div class="space-y-2 pt-2 border-t border-[var(--border-color)]">
        <label class="flex items-center justify-between cursor-pointer">
          <span class="text-[var(--text-main)]">Высокий контраст</span>
          <input type="checkbox" :checked="isHighContrast" @change="toggleContrast" class="accent-[#e85a4f] w-4 h-4 cursor-pointer">
        </label>

        <label class="flex items-center justify-between cursor-pointer">
          <span class="text-[var(--text-main)]">Линейка для чтения</span>
          <input type="checkbox" :checked="isGuideActive" @change="toggleGuide" class="accent-[#e85a4f] w-4 h-4 cursor-pointer">
        </label>
      </div>

      <button 
        @click="resetAll" 
        type="button"
        class="w-full py-1.5 text-xs text-[var(--text-muted)] hover:text-[#e85a4f] border border-dashed border-[var(--border-color)] rounded-lg cursor-pointer transition-colors"
      >
        Сбросить настройки
      </button>
    </div>
  </div>
</template>
