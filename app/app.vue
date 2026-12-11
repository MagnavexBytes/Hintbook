<template>
  <div class="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] antialiased transition-colors duration-200">
    <AppHeader /> 
    <NuxtPage />
    
    <ReadingGuide />
  </div>
</template>

<style>
:root {
  --bg-page: #f8fafc;
  --bg-card: #ffffff;
  --bg-input: #f8fafc;
  --bg-glass: rgba(255, 255, 255, 0.9);
  --bg-overlay: rgba(15, 23, 42, 0.4);
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --accent-color: #e85a4f;
  --danger-bg: #fef2f2;
  --font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
}

html.dark {
  --bg-page: #121212;
  --bg-card: #1c1c1e;
  --bg-input: #141416;
  --bg-glass: rgba(28, 28, 30, 0.9);
  --bg-overlay: rgba(0, 0, 0, 0.7);
  --text-main: #f4f4f5;
  --text-muted: #a1a1aa;
  --border-color: #2e2e32;
  --accent-color: #e85a4f;
  --danger-bg: rgba(239, 68, 68, 0.15);
}

html.dark .home-page {
  filter: brightness(0.85) contrast(1.05);
}

html.high-contrast {
  --bg-page: #000000 !important;
  --bg-card: #000000 !important;
  --bg-input: #000000 !important;
  --bg-glass: #000000 !important;
  --bg-overlay: #000000 !important;
  --text-main: #ffff00 !important;
  --text-muted: #ffffff !important;
  --border-color: #ffff00 !important;
  --danger-bg: #330000 !important;
}

html.high-contrast .home-page {
  background-image: none !important;
}
html.high-contrast * {
  box-shadow: none !important;
}

html.font-serif {
  --font-family: Georgia, Cambria, "Times New Roman", Times, serif;
}
html.font-mono {
  --font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

body {
  background-color: var(--bg-page);
  color: var(--text-main);
  font-family: var(--font-family);
  transition: background-color 0.25s ease, color 0.25s ease;
  margin: 0;
}

html.dark .theme-icon,
html.high-contrast .theme-icon {
  filter: invert(1) brightness(1.2);
}
</style>
