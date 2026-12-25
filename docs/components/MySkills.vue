<script setup>
defineProps({ compact: Boolean })
const skills = [
  ['Frontend', 'Vue.js,Nuxt,Vuex,Vuetify,React,JavaScript,HTML,CSS,Sass'],
  [
    'Data & backend',
    'Node.js,Express,Firebase,SQL,MySQL,Oracle,SQLite,REST APIs',
  ],
  ['Tools & testing', 'Git,SVN,Jest,Docker,Jira,Trello,AI coding assistants'],
  ['Visualization', 'D3.js,Highcharts,Responsive web design'],
  ['Collaboration', 'Communication,Teamwork,Leadership'],
  ['Work habits', 'Problem solving,Time management,Adaptability'],
]
</script>
<template>
  <div class="grid">
    <div
      v-for="([title, list], i) in skills.slice(0, compact ? 3 : skills.length)"
      :key="title"
      class="card"
    >
      <small>/ 0{{ i + 1 }}</small>
      <h3>{{ title }}</h3>
      <div>
        <span class="tag" v-for="tag in list.split(',')" :key="tag">{{
          tag
        }}</span>
      </div>
    </div>
  </div>
</template>
