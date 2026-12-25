<script setup>
import { ref, watch } from 'vue'
import { useData } from 'vitepress'
const { page, frontmatter, isDark, theme } = useData()
const open = ref(false)
watch(page, () => (open.value = false))
</script>
<template>
  <header @keydown.esc="open = false">
    <nav>
      <a class="brand" href="/" @click="open = false"
        ><em>&lt;/&gt;</em>Eka Risyana</a
      >
      <div class="links" :class="{ open }" id="links" @click="open = false">
        <a
          v-for="item in theme.nav"
          :key="item.link"
          :href="item.link"
          :aria-current="page.relativePath === item.file ? 'page' : undefined"
          >{{ item.text }}</a><a href="#contact">Contact</a>
      </div>
      <button aria-label="Toggle dark and light mode" @click="isDark = !isDark">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
        >
          <path
            class="theme-icon moon"
            d="M21 13A9 9 0 0 1 11 3A9 9 0 1 0 21 13Z"
          />
          <g class="theme-icon sun">
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
            />
          </g>
        </svg>
      </button>
      <button
        id="menu"
        aria-label="Menu"
        aria-controls="links"
        :aria-expanded="open"
        @click="open = !open"
      >
        ☰
      </button>
    </nav>
  </header>
  <main>
    <div v-if="page.isNotFound" class="intro">
      <h1>Page not found</h1>
      <a href="/">← Home</a>
    </div>
    <Content
      v-else-if="page.relativePath === 'index.md' || !frontmatter.title"
    />
    <template v-else
      ><div class="intro">
        <small
          ><a href="/">← Home</a> /
          {{
            theme.nav.find((item) => item.file === page.relativePath)?.text
          }}</small
        >
        <h1>{{ frontmatter.title }}<em>.</em></h1>
      </div>
      <section><Content /></section
    ></template>
    <section class="contact" id="contact">
      <small>Contact</small>
      <h2>Let’s talk<em>.</em></h2>
      <a class="btn primary" href="mailto:risyana@gmail.com"
        >risyana@gmail.com ↗</a
      >
    </section>
  </main>
  <footer>
    © {{ new Date().getFullYear() }} Eka Risyana<a
      href="https://github.com/risyana"
      >GitHub ↗</a
    ><a href="#app">Back to top ↑</a>
  </footer>
</template>
