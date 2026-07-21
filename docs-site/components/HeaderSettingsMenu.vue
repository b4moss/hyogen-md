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
      class="header-icon-button"
      aria-label="Settings"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click="open = !open"
    >
      ⚙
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
