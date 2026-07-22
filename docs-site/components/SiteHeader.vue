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
          <svg
            class="header-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="currentColor"
              d="M0 0v24h24V0H0zm19.2 19.2h-4.8V7.2H9.6v12H4.8V4.8h14.4v14.4z"
            />
          </svg>
        </a>
        <a
          class="header-icon-link"
          href="https://github.com/b4m-oss/hyogen-md"
          aria-label="GitHub repository"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            class="header-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="currentColor"
              d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.6 4.3 18.6 4.6 18.6 4.6c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.7-2.9 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"
            />
          </svg>
        </a>
        <HeaderSettingsMenu />
      </div>
    </div>
  </header>
</template>
