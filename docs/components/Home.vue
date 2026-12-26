<script setup>
import Portrait from './Portrait.vue'
import MyPortfolio from './MyPortfolio.vue'
import MySkills from './MySkills.vue'
import MyWorkExperience from './MyWorkExperience.vue'
const sections = [
  {
    component: MyWorkExperience,
    id: 'experience',
    label: 'Experience',
    title: 'Work history',
    url: '/work-experience',
    link: 'Full experience',
  },
  {
    component: MyPortfolio,
    id: 'projects',
    label: 'Portfolio',
    title: 'Selected projects',
    url: '/portfolio',
    link: 'All projects',
  },
  {
    component: MySkills,
    id: 'skills',
    label: 'Skills',
    title: 'Tech stack',
    url: '/skills',
    link: 'All skills',
  },
]
</script>
<template>
  <div class="hero">
    <div>
      <small><span class="dot"></span>Currently at Mekari</small>
      <h1>Eka Risyana<em>.</em></h1>
      <h2>Frontend Developer</h2>
      <p>
        I build responsive interfaces with Vue.js. For the past six years and
        counting, I’ve worked across startups and enterprise teams.
      </p>
      <div class="actions">
        <a class="btn primary" href="#projects">View projects ↓</a
        ><a class="btn" href="https://github.com/risyana">GitHub ↗</a
        ><a class="btn" href="#contact">Contact</a>
      </div>
    </div>
    <Portrait class="hero-photo" />
  </div>
  <section class="split" id="about">
    <div class="about-heading">
      <div>
        <small>01 / About</small>
        <h2>From ERP<br />to frontend<em>.</em></h2>
      </div>
      <Portrait class="about-photo" />
    </div>
    <div>
      <p>
        I started out as an ERP consultant at Fujitsu Indonesia. In 2019, I
        moved into frontend development at Metranet, working on Vutura and
        ChatAja.
      </p>
      <p>
        Today I work on Talenta at Mekari. I collaborate with designers and
        product teams to turn ideas into interfaces that are easy to use and
        maintain.
      </p>
      <p>
        I also use coding agents in my daily work. Before I ask an agent to
        change code, I share the relevant context and work through a plan.
      </p>
    </div>
  </section>
  <section v-for="(item, index) in sections" :key="item.id" :id="item.id">
    <div class="row">
      <div>
        <small>0{{ index + 2 }} / {{ item.label }}</small>
        <h2>{{ item.title }}<em>.</em></h2>
      </div>
      <a :href="item.url">{{ item.link }} ↗</a>
    </div>
    <component :is="item.component" compact />
  </section>
</template>
