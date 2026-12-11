<script setup lang="ts">
const isGuideActive = useState('a11y-reading-guide', () => false)
const mouseY = ref(0)

const updatePosition = (e: MouseEvent) => {
  mouseY.value = e.clientY
}

onMounted(() => {
  window.addEventListener('mousemove', updatePosition)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', updatePosition)
})
</script>

<template>
  <div 
    v-if="isGuideActive"
    class="fixed left-0 right-0 h-8 pointer-events-none z-[100] border-y-2 border-[#e85a4f] bg-[#e85a4f]/10 transition-transform duration-75 ease-out"
    :style="{ transform: `translateY(${mouseY - 16}px)` }"
  />
</template>
