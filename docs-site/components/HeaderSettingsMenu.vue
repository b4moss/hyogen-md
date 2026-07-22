<script setup lang="ts">
import type { DocsLocale } from '../composables/useDocsLocale'
import type { ThemePreference } from '../composables/useSiteTheme'

const { locale, switchLocalePath } = useDocsLocale()
const { preference, setPreference } = useSiteTheme()
const open = ref(false)
const root = ref<HTMLElement | null>(null)

async function changeLocale(event: Event) {
  const target = (event.target as HTMLSelectElement).value as DocsLocale
  open.value = false
  await navigateTo(switchLocalePath(target))
}

function changeTheme(event: Event) {
  setPreference((event.target as HTMLSelectElement).value as ThemePreference)
}

function onDocumentClick(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <div
    ref="root"
    class="settings-menu"
  >
    <button
      type="button"
      class="header-icon-button header-settings-button"
      aria-label="Settings"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click="open = !open"
    >
      <svg
        class="header-settings-button__gear"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.2 7.2 0 0 0-1.62-.94l-.36-2.54A.48.48 0 0 0 14 2h-4a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.55-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.65 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.77 14.5a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.38.3.59.22l2.39-.96c.5.39 1.04.71 1.62.94l.36 2.54c.05.24.25.41.48.41h4c.24 0 .44-.17.48-.41l.36-2.54c.59-.23 1.13-.55 1.62-.94l2.39.96c.22.09.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"
        />
      </svg>
      <svg
        class="header-settings-button__chevron"
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M4.2 6.2a.75.75 0 0 1 1.06 0L8 8.94l2.74-2.74a.75.75 0 1 1 1.06 1.06l-3.27 3.27a.75.75 0 0 1-1.06 0L4.2 7.26a.75.75 0 0 1 0-1.06z"
        />
      </svg>
    </button>
    <div
      v-if="open"
      class="settings-menu__panel"
      role="menu"
      aria-label="Settings"
    >
      <label>
        <span>Language</span>
        <select
          :value="locale"
          aria-label="Language"
          @change="changeLocale"
        >
          <option value="en">EN</option>
          <option value="ja">JA</option>
        </select>
      </label>
      <label>
        <span>Theme</span>
        <select
          :value="preference"
          aria-label="Theme"
          @change="changeTheme"
        >
          <option value="light">☀ Light</option>
          <option value="dark">☾ Dark</option>
          <option value="system">▣ System</option>
        </select>
      </label>
    </div>
  </div>
</template>
