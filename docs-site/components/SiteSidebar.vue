<script setup lang="ts">
const emit = defineEmits<{
  navigate: []
}>()

const { locale, navPath } = useDocsLocale()
const prefix = computed(() => (locale.value === 'ja' ? '/ja' : ''))

// Sort by `_stem` so numbered prefixes (`2.render-server.md`) control order;
// `_path` stays unprefixed (`/api/render-server`) for links.
const { data: apiPages } = await useAsyncData(
  () => `sidebar-${locale.value}-api`,
  () =>
    queryContent(`${prefix.value}/api`)
      .only(['_path', 'title', '_stem'])
      .sort({ _stem: 1, $numeric: true })
      .find(),
)
const { data: syntaxPages } = await useAsyncData(
  () => `sidebar-${locale.value}-syntax`,
  () =>
    queryContent(`${prefix.value}/syntax`)
      .only(['_path', 'title', '_stem'])
      .sort({ _stem: 1, $numeric: true })
      .find(),
)

const labels = computed(() =>
  locale.value === 'ja'
    ? {
        overview: '概要',
        install: 'クイックインストール',
        setup: 'セットアップ',
        syntax: 'テンプレート構文',
        changelog: '変更履歴',
      }
    : {
        overview: 'Overview',
        install: 'Quick install',
        setup: 'Setup',
        syntax: 'Template syntax',
        changelog: 'Changelog',
      },
)

function childrenOf(pages: Array<{ _path?: string; title?: string }> | null, root: string) {
  return (pages ?? []).filter((page) => page._path && page._path !== navPath(root))
}
</script>

<template>
  <nav
    class="sidebar-nav"
    aria-label="Documentation"
  >
    <NuxtLink
      :to="navPath('/')"
      @click="emit('navigate')"
    >
      {{ labels.overview }}
    </NuxtLink>
    <NuxtLink
      :to="navPath('/install')"
      @click="emit('navigate')"
    >
      {{ labels.install }}
    </NuxtLink>
    <NuxtLink
      :to="navPath('/setup')"
      @click="emit('navigate')"
    >
      {{ labels.setup }}
    </NuxtLink>

    <section>
      <NuxtLink
        class="sidebar-nav__section"
        :to="navPath('/api')"
        @click="emit('navigate')"
      >
        API
      </NuxtLink>
      <NuxtLink
        v-for="page in childrenOf(apiPages, '/api')"
        :key="page._path"
        class="sidebar-nav__child"
        :to="page._path!"
        @click="emit('navigate')"
      >
        {{ page.title }}
      </NuxtLink>
    </section>

    <section>
      <NuxtLink
        class="sidebar-nav__section"
        :to="navPath('/syntax')"
        @click="emit('navigate')"
      >
        {{ labels.syntax }}
      </NuxtLink>
      <NuxtLink
        v-for="page in childrenOf(syntaxPages, '/syntax')"
        :key="page._path"
        class="sidebar-nav__child"
        :to="page._path!"
        @click="emit('navigate')"
      >
        {{ page.title }}
      </NuxtLink>
    </section>

    <NuxtLink
      to="/playground"
      @click="emit('navigate')"
    >
      Playground
    </NuxtLink>
    <NuxtLink
      :to="navPath('/changelog')"
      @click="emit('navigate')"
    >
      {{ labels.changelog }}
    </NuxtLink>
  </nav>
</template>
