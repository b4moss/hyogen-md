<script setup lang="ts">
const { navPath } = useDocsLocale()
</script>

<template>
  <header class="site-header">
    <div class="site-header__inner">
      <NuxtLink
        class="site-brand"
        :to="navPath('/')"
      >
        hyogen.md
      </NuxtLink>

      <div class="site-controls">
        <a
          class="header-icon-link header-icon-link--npm"
          href="https://www.npmjs.com/package/@b4moss/hyogen-md"
          aria-label="npm package"
          target="_blank"
          rel="noopener noreferrer"
        >
          npm
        </a>
        <a
          class="header-icon-link"
          href="https://github.com/b4m-oss/hyogen-md"
          aria-label="GitHub repository"
          target="_blank"
          rel="noopener noreferrer"
        >
          GH
        </a>
        <HeaderSettingsMenu />
      </div>
    </div>
  </header>
</template>
