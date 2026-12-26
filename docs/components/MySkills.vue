<script setup>
defineProps({ compact: Boolean })
const skills = [
  ['Frontend', 'Vue.js,Nuxt,Vuex,Vuetify,React,JavaScript,HTML,CSS,Sass'],
  [
    'Data & backend',
    'Node.js,Express,Firebase,SQL,MySQL,Oracle,SQLite,REST APIs',
  ],
  ['Tools & testing', 'Git,SVN,Jest,Docker,Jira,Trello'],
  ['AI-Assisted Development'],
  ['Visualization', 'D3.js,Highcharts,Responsive web design'],
  ['Collaboration', 'Communication,Teamwork,Leadership'],
  ['Work habits', 'Problem solving,Time management,Adaptability'],
]

const tools = [
  { name: 'Claude Code', status: 'Primary' },
  { name: 'GitHub Copilot' },
  { name: 'Codex', status: 'Exploring' },
]
const workflows = [
  'Planning mode',
  'Context engineering',
  'Custom instructions',
  'Reusable skills',
  'MCP integrations',
  'Multi-agent orchestration',
  'Code review',
  'Debugging',
  'Refactoring',
  'Test generation',
]
</script>
<template>
  <div class="grid skill-grid" :class="{ compact }">
    <article
      v-for="([title, list], i) in skills.slice(0, compact ? 4 : skills.length)"
      :key="title"
      class="card"
      :class="{ ai: !list }"
      :id="!list ? 'ai' : undefined"
    >
      <template v-if="list">
        <small>/ 0{{ i + 1 }}</small>
        <h3>{{ title }}</h3>
        <div>
          <span class="tag" v-for="tag in list.split(',')" :key="tag">{{
            tag
          }}</span>
        </div>
      </template>
      <template v-else>
        <div class="row">
          <small>/ 0{{ i + 1 }}</small
          ><svg
            aria-hidden="true"
            width="29"
            height="29"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          >
            <path
              d="M13 5Q14 16 24 17Q14 18 13 29Q12 18 2 17Q12 16 13 5ZM25 2Q25 8 31 8Q25 8 25 14Q25 8 19 8Q25 8 25 2Z"
            />
          </svg>
        </div>
        <template v-if="compact">
          <h3>{{ title }}</h3>
          <div>
            <span class="tag" v-for="tool in tools" :key="tool.name">{{
              tool.name
            }}</span>
          </div>
          <a href="/skills#ai">See how I work →</a>
        </template>
        <template v-else>
          <h3>AI-Assisted &amp; Agentic Development</h3>
          <p>
            Claude Code is my primary coding agent. I use it to explore a
            codebase, plan changes and draft tests. I review the diffs and
            decide which changes to keep.
          </p>
          <div class="ai-details">
            <div>
              <small>Tools</small>
              <ul>
                <li v-for="tool in tools" :key="tool.name">
                  {{ tool.name
                  }}<span
                    v-if="tool.status"
                    :class="{ 'is-primary': tool.status === 'Primary' }"
                    >{{ tool.status }}</span
                  >
                </li>
              </ul>
            </div>
            <div>
              <small>Development workflows</small>
              <div>
                <span
                  class="tag"
                  v-for="workflow in workflows"
                  :key="workflow"
                  >{{ workflow }}</span
                >
              </div>
            </div>
          </div>
        </template>
      </template>
    </article>
  </div>
</template>
<style scoped>
.skill-grid.compact {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.ai {
  border-color: color-mix(in srgb, var(--mint) 42%, var(--line));
  background: linear-gradient(
    115deg,
    color-mix(in srgb, var(--mint) 6%, var(--panel)),
    var(--panel) 85%
  );
}
.ai .row {
  flex-direction: row;
  align-items: center;
  margin: 0;
  color: var(--mint);
  height: 21px;
}
.ai p {
  max-width: 78ch;
  font-size: 16px;
}
.ai h3 {
  line-height: 1.22;
}
.ai a {
  align-self: start;
}
.ai a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.skill-grid:not(.compact) .ai {
  grid-column: 1/-1;
  padding: 32px;
  gap: 20px;
}
.ai-details {
  display: grid;
  grid-template-columns: 32% 1fr;
  gap: 5%;
  border-top: 1px solid var(--line);
  padding-top: 22px;
}
.ai-details small {
  display: block;
  margin-bottom: 14px;
  font-size: 12px;
}
.ai-details ul {
  padding: 0;
  margin: 0;
  list-style: none;
}
.ai-details li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  min-height: 34px;
  font-weight: 550;
}
.ai-details li span {
  color: var(--muted);
  font: 12px Mono;
  background: color-mix(in srgb, var(--muted) 12%, transparent);
  padding: 3px 8px;
  border-radius: 6px;
}
.ai-details li span.is-primary {
  color: var(--mint);
  background: color-mix(in srgb, var(--mint) 9%, transparent);
}
.ai .tag {
  max-width: 100%;
  overflow-wrap: anywhere;
}
@media (min-width: 701px) and (max-width: 850px) {
  .skill-grid:not(.compact) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .skill-grid .card {
    padding: 16px;
  }
  .skill-grid h3 {
    font-size: 21px;
  }
  .skill-grid .tag {
    white-space: normal;
    overflow-wrap: anywhere;
  }
}
@media (max-width: 850px) {
  .ai-details {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
@media (max-width: 700px) {
  .skill-grid.compact {
    grid-template-columns: 1fr;
  }
  .skill-grid:not(.compact) .ai {
    padding: 20px;
  }
  .ai h3 {
    font-size: 23px;
  }
}
</style>
