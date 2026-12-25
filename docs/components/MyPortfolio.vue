<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
const props = defineProps<{ compact?: boolean }>()
interface Project {
  name: string
  tech?: string
  desc?: string
  github?: string
  url?: string
  hidden?: boolean | number
}
const selected = [
  "Conway's Game of Life",
  'Markdown Previewer',
  'Pomodoro Clock App',
]
const descriptions = [
  'A cellular automaton built with React, based on John Conway’s rules.',
  'Write Markdown and preview the formatted text side by side.',
  'A focus timer for alternating work sessions and breaks.',
]
const projects = ref<Project[]>([])
const loading = ref(true)
const failed = ref(false)
const cards = computed(() => {
  const ordered = projects.value
    .map((p) => ({ ...p, cover: selected.indexOf(p.name) }))
    .sort(
      (a, b) =>
        (a.cover < 0 ? 3 : a.cover) - (b.cover < 0 ? 3 : b.cover) ||
        a.name.localeCompare(b.name),
    )
  return props.compact ? ordered.slice(0, 3) : ordered
})
let stop: (() => void) | undefined
let disposed = false
let timeout: ReturnType<typeof setTimeout>
function error() {
  loading.value = false
  failed.value = true
  clearTimeout(timeout)
  stop?.()
}
async function load() {
  loading.value = true
  failed.value = false
  try {
    const [{ getDatabase, ref: dbRef, onValue }, { default: app }] =
      await Promise.all([import('firebase/database'), import('../firebase')])
    if (disposed) return
    timeout = setTimeout(error, 15000)
    stop = onValue(
      dbRef(getDatabase(app), 'portfolio'),
      (snapshot) => {
        clearTimeout(timeout)
        projects.value = Object.values<Project>(snapshot.val() || {}).filter(
          (p) => p && !p.hidden && typeof p.name === 'string',
        )
        loading.value = false
      },
      error,
    )
  } catch {
    error()
  }
}
onMounted(load)
onUnmounted(() => {
  disposed = true
  clearTimeout(timeout)
  stop?.()
})
const valid = (url?: string) => url && /^https?:\/\//i.test(url)
</script>
<template>
  <p v-if="loading" role="status">Loading projects…</p>
  <div v-else-if="failed" role="alert">
    <p>Projects couldn’t be loaded.</p>
    <button @click="load">Try again</button>
  </div>
  <p v-else-if="!cards.length">No published projects yet.</p>
  <div v-else class="grid">
    <article v-for="p in cards" :key="p.name" class="card">
      <div
        v-if="p.cover >= 0"
        class="cover"
        :class="'c' + p.cover"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 180 120"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <g v-if="p.cover === 0">
            <template
              v-for="(
                cell, j
              ) in '0100101010010010110101001011001100101011001010010'"
              :key="j"
            >
              <rect
                v-if="cell === '1'"
                :x="34 + (j % 7) * 16"
                :y="5 + Math.floor(j / 7) * 16"
                width="13"
                height="13"
                rx="3"
                fill="currentColor"
              />
            </template>
          </g>
          <g v-else-if="p.cover === 1">
            <rect x="8" y="10" width="164" height="100" rx="7" />
            <path
              d="M8 30h164M88 30v80M22 49h48M22 61h32M22 73h41M104 77h51M104 88h30"
            />
            <text
              x="103"
              y="65"
              fill="currentColor"
              stroke="none"
              font-size="24"
            >
              Aa
            </text>
          </g>
          <g v-else>
            <circle cx="90" cy="60" r="52" opacity=".25" />
            <circle
              cx="90"
              cy="60"
              r="52"
              stroke-width="5"
              stroke-dasharray="230 330"
              transform="rotate(-90 90 60)"
            />
            <text
              x="90"
              y="68"
              text-anchor="middle"
              font-size="25"
              stroke="none"
              fill="currentColor"
            >
              25:00
            </text>
          </g>
        </svg>
      </div>
      <h3>{{ p.name }}</h3>
      <p>{{ descriptions[p.cover] || p.desc }}</p>
      <div>
        <span
          class="tag"
          v-for="tag in p.tech
            ?.replace(/reactjs/gi, 'React')
            .replace(/jquery/gi, 'jQuery')
            .split(/, */)"
          :key="tag"
          >{{ tag }}</span
        >
      </div>
      <div class="project-links">
        <a v-if="valid(p.github)" :href="p.github">Source code ↗</a
        ><a v-if="valid(p.url)" :href="p.url">Visit project ↗</a>
      </div>
    </article>
  </div>
</template>
