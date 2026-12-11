<script setup lang="ts">
const colorMode = useColorMode()

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="bg-[var(--bg-card)] border-b border-[var(--border-color)] px-6 py-4 shadow-sm sticky top-0 z-50 transition-colors duration-200">
    <div class="max-w-6xl mx-auto flex justify-between items-center">
      
      <NuxtLink to="/" class="header-part flex items-center gap-3 cursor-pointer group">
        <img class="logo w-10 h-10 object-contain" src="/logo/history-book_18396190.png" alt="HintBook Logo">
        <h1 class="text-2xl font-black tracking-wider text-[#e85a4f] group-hover:text-[#d64f45] transition-colors">HINTBOOK</h1>
      </NuxtLink>

      <div class="flex items-center gap-6">
        <div class="header-part flex items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
          <img class="icon-small theme-icon w-5 h-5" src="/icons/magnification_8396560.png" alt="">
          <span class="text-sm font-medium text-[var(--text-main)]">Навигация</span>
        </div>

        <NuxtLink to="/loadwork" class="header-part flex items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
          <img class="icon-small theme-icon w-5 h-5" src="/icons/book_4855350.png" alt="">
          <span class="text-sm font-medium text-[var(--text-main)]">Библиотека</span>
        </NuxtLink>

        <div class="header-part flex items-center gap-2 border-l border-[var(--border-color)] pl-6 cursor-pointer hover:opacity-80 transition-opacity">
          <img class="icon-big theme-icon w-6 h-6" src="/icons/user_4855270.png" alt="User">
          <h3 class="font-semibold text-sm text-[var(--text-main)]">Авторизация</h3>
        </div>

        <button 
          @click="toggleTheme" 
          type="button"
          class="px-3 py-1.5 rounded-md border border-[var(--border-color)] text-sm font-medium text-[var(--text-main)] hover:opacity-80 transition-all cursor-pointer"
        >
          <ClientOnly fallback="🌓 Тема">
            {{ colorMode.value === 'dark' ? '☀️ Светлая' : '🌙 Тёмная' }}
          </ClientOnly>
        </button>
      </div>

    </div>
  </header>
</template>

<style scoped>
/* Инвертируем чёрные PNG-иконки в белые при включении тёмной темы */
:global(html.dark) .theme-icon {
  filter: invert(1) brightness(0.9);
}
</style>
