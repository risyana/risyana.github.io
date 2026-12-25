<script setup>
defineProps({ compact: Boolean })
const jobs = [
  [
    '2022 — Present',
    'Mekari',
    'Frontend Developer',
    'I work on Talenta with the frontend, product and design teams.',
  ],
  [
    '2019 — 2021',
    'Metranet',
    'Frontend Developer',
    'I worked on Vutura and ChatAja at Metranet by Telkom Indonesia.',
  ],
  [
    '2013 — 2019',
    'Fujitsu Indonesia',
    'ERP Consultant',
    'I spent six years in ERP consulting before moving into frontend development.',
  ],
]
</script>
<template>
  <details
    v-for="[date, name, role, text] in jobs"
    :key="name"
    :open="!compact"
  >
    <summary>
      <span>{{ date }}</span
      ><b>{{ name }}</b
      ><i>{{ role }}</i>
    </summary>
    <p>{{ text }}</p>
  </details>
</template>
