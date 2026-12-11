<template>
  <div class="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] font-sans antialiased transition-colors duration-200">
    <AppHeader /> 
    
    <NuxtPage /> 
  </div>
</template>

<style>
/* Светлая тема (по умолчанию) */
:root {
  --bg-page: #f8fafc;
  --bg-card: #ffffff;
  --bg-input: #f8fafc;
  --bg-glass: rgba(255, 255, 255, 0.9);
  --bg-overlay: rgba(15, 23, 42, 0.4);
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --accent-color: #3b82f6;
  --danger-bg: #fef2f2;
}

/* Тёмная тема */
html.dark {
  --bg-page: #0f172a;
  --bg-card: #1e293b;
  --bg-input: #0f172a;
  --bg-glass: rgba(30, 41, 59, 0.88);
  --bg-overlay: rgba(2, 6, 23, 0.65);
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --border-color: #334155;
  --accent-color: #60a5fa;
  --danger-bg: rgba(239, 68, 68, 0.15);
}

body {
  background-color: var(--bg-page);
  color: var(--text-main);
  transition: background-color 0.25s ease, color 0.25s ease;
  margin: 0;
}
</style>
