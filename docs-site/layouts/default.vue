<script setup lang="ts">
const sidebarOpen = ref(false)
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <button
      type="button"
      class="sidebar-toggle"
      :aria-expanded="sidebarOpen"
      aria-controls="docs-sidebar"
      @click="sidebarOpen = !sidebarOpen"
    >
      {{ sidebarOpen ? 'Close navigation' : 'Open navigation' }}
    </button>
    <div class="site-layout">
      <aside
        id="docs-sidebar"
        class="site-sidebar"
        :class="{ 'is-open': sidebarOpen }"
      >
        <SiteSidebar @navigate="sidebarOpen = false" />
      </aside>
      <main class="site-main">
        <slot />
      </main>
    </div>
    <footer class="site-footer">
      <div class="site-footer__inner">
        <span>@b4moss/hyogen-md</span>
        <span>
          <a
            href="https://www.npmjs.com/package/@b4moss/hyogen-md"
            target="_blank"
            rel="noopener noreferrer"
          >npm</a>
          ·
          <a
            href="https://github.com/b4m-oss/hyogen-md"
            target="_blank"
            rel="noopener noreferrer"
          >GitHub</a>
        </span>
      </div>
    </footer>
  </div>
</template>
