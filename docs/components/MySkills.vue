<script lang="ts" setup>

type SkillCategory = {
    soft: string[];
    technical: string[];
};

const skills: SkillCategory = {
    soft: [
        'Effective Communication', 'Problem solving', 'Time management', 'Team player', 'Adaptability', 'Leadership',
    ],
    technical: [
        'HTML', 'CSS', 'Vue', 'Nuxt', 'Vuex', 'Vuetify',
        'Responsive Web', 'JavaScript (ES6)', 'AI coding assistant', 'REST API', 'Version Control (Git, SVN)', 'SCSS/SASS',
        'ReactJS', 'NodeJS (Express)', 'DBMS (Oracle, MySQL, SQLite)', 'SQL',
        'Unit test (Jest)', 'Agile Tools (Jira, Trello)', 'Firebase (DB, Hosting)', 'Visualization (Highchart, D3)', 'Docker',
    ]
};
</script>

<template>
    <main class="page">
        <section class="skill-section animate-fade-up" style="animation-delay: 100ms;">
            <h3 class="section-header">
                <span class="icon">💡</span> Soft Skills
            </h3>
            <div class="skills-grid">
                <div class="skill-chip soft" v-for="soft in skills.soft" :key="soft">
                    {{ soft }}
                </div>
            </div>
        </section>

        <section class="skill-section animate-fade-up" style="animation-delay: 200ms;">
            <h3 class="section-header">
                <span class="icon">🛠️</span> Technical Stack
            </h3>
            <div class="skills-grid">
                <div class="skill-chip tech" v-for="technical in skills.technical" :key="technical">
                    {{ technical }}
                </div>
            </div>
        </section>

    </main>
</template>

<style scoped>
.page {
    margin: 0 auto;
    padding: 20px 0;
}

.skill-section {
    margin-bottom: 40px;
}

.section-header {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--color-text-main);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.icon {
    font-size: 1.2em;
}

.skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.skill-chip {
    display: inline-flex;
    align-items: center;
    padding: 8px 16px;
    font-size: 0.95rem;
    font-weight: 500;
    border-radius: 50px;
    /* Pillow shape */
    transition: all 0.2s ease;
    cursor: default;
    background-color: var(--vp-c-bg-soft);
    border: 1px solid transparent;
    color: var(--color-text-main);
    box-shadow: var(--shadow-sm);
}

.skill-chip:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: var(--shadow-md);
}

/* Specific styles for Soft vs Tech */
/* Specific styles for Soft vs Tech - both using soft style now per request */
.skill-chip.soft,
.skill-chip.tech {
    border-color: rgba(96, 125, 139, 0.2);
}

.skill-chip.soft:hover,
.skill-chip.tech:hover {
    background-color: #f0f4f8;
    border-color: #b0bec5;
}

:global(.dark) .skill-chip.soft:hover,
:global(.dark) .skill-chip.tech:hover {
    background-color: #2c3e50;
    border-color: #546e7a;
}
</style>