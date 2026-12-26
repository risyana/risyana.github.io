<script setup>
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
    <div class="art">
      <svg viewBox="0 0 480 420" aria-hidden="true">
        <defs>
          <pattern
            id="dots"
            width="19"
            height="19"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".22" />
          </pattern>
          <linearGradient id="face" x2="1" y2="1">
            <stop stop-color="#448e83" />
            <stop offset="1" stop-color="#142736" />
          </linearGradient>
          <linearGradient id="edge">
            <stop stop-color="#25495b" />
            <stop offset=".5" stop-color="#4baf92" />
            <stop offset=".51" stop-color="#1c5148" />
            <stop offset="1" stop-color="#152739" />
          </linearGradient>
          <g id="layer" stroke="#8af1c0" stroke-linejoin="round">
            <path
              fill="url(#edge)"
              d="M80 145v16q0 5 9 10l140 77q11 6 22 0l140-77q9-5 9-10v-16Z"
            />
            <path
              fill="url(#face)"
              d="M90 136 228 60q12-6 24 0l138 76q20 9 0 18l-138 76q-12 6-24 0L90 154q-20-9 0-18Z"
            />
            <path fill="none" d="m340 190 26-14" stroke-width="3" />
          </g>
        </defs>
        <rect width="480" height="420" fill="url(#dots)" />
        <g
          fill="none"
          stroke="currentColor"
          stroke-dasharray="4 6"
          opacity=".55"
        >
          <path
            d="M12 250 455 7M28 8l440 242M240 14v383M25 205l375 206M455 205 80 411"
          />
        </g>
        <use href="#layer" y="126" opacity=".58" />
        <use href="#layer" y="63" opacity=".85" />
        <use href="#layer" />
        <path
          d="m122 145 118-65 118 65-118 65Z"
          stroke="#98fdd0"
          opacity=".3"
          fill="none"
        />
        <path
          d="m209 126-35 19 35 19m62-38 35 19-35 19m-14-48-34 58"
          fill="none"
          stroke="#bcffda"
          stroke-width="9"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
        <g fill="currentColor">
          <circle cx="50" cy="229" r="4" />
          <circle cx="428" cy="228" r="4" />
          <circle cx="240" cy="25" r="4" />
        </g>
      </svg>
    </div>
  </div>
  <section class="split">
    <div>
      <small>01 / About</small>
      <h2>From ERP<br />to frontend<em>.</em></h2>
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
