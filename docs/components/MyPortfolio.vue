<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { getDatabase, ref as dbRef, onValue } from "firebase/database";
import firebaseApp from '../firebase';

interface Portfolio {
    name: string;
    url: string;
    desc: string;
    tech: string;
    github: string;
}

const portfolios = ref<Portfolio[]>([]);
const isFetching = ref(false);

function fetchDataPortfoliosOnce(ref: ReturnType<typeof dbRef>) {
    isFetching.value = true;
    onValue(ref, (data) => {
        const val = data.val();
        if (val) {
            let arr = Array.isArray(val) ? val : Object.values(val);
            // Sort descending by name (or change to another property if needed)
            arr = arr.sort((a, b) => a.name.localeCompare(b.name));
            portfolios.value = arr;
        } else {
            portfolios.value = [];
        }
        isFetching.value = false;
    }, (error) => {
        console.log(error);
        isFetching.value = false;
    });
}

onMounted(() => {
    const db = getDatabase(firebaseApp);
    const dbPortfolios = dbRef(db, 'portfolio');
    fetchDataPortfoliosOnce(dbPortfolios);
});
</script>

<template>
    <main class="page">
        <h3 class="section-title">Project Portfolio</h3>

        <div v-if="isFetching" class="loading">
            <span class="loader"></span> Loading projects...
        </div>

        <div v-else class="portfolio-grid">
            <div class="portfolio-card animate-fade-up" v-for="(portfolio, index) in portfolios" :key="portfolio.name"
                :style="{ animationDelay: `${index * 100}ms` }">
                <div class="card-header">
                    <a class="project-title" target="_blank" :href="portfolio.url">
                        {{ portfolio.name }}
                        <span class="external-icon">↗</span>
                    </a>
                </div>

                <p class="desc">{{ portfolio.desc }}</p>

                <div class="tech-stack">
                    <span class="tech-tag" v-for="(tech, idx) in portfolio.tech.split(',')" :key="idx">
                        {{ tech.trim() }}
                    </span>
                </div>

                <div class="card-footer">
                    <a :href="portfolio.github" target="_blank" class="github-link">
                        <span class="icon-github"></span> View Code
                    </a>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped>
.page {
    margin: 0 auto;
    padding: 20px 0;
}

.section-title {
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 2rem;
    color: var(--color-text-main);
    border-bottom: 2px solid var(--vp-c-brand-light);
    display: inline-block;
    padding-bottom: 5px;
}

.loading {
    text-align: center;
    padding: 40px;
    color: var(--color-text-light);
    font-size: 1.1rem;
}

.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 24px;
}

.portfolio-card {
    background: var(--vp-c-bg-soft);
    border-radius: var(--radius-md);
    padding: 24px;
    box-shadow: var(--shadow-sm);
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    display: flex;
    flex-direction: column;
    border: 1px solid transparent;
    height: 100%;
}

.portfolio-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
    border-color: rgba(52, 81, 178, 0.1);
    background: white;
}

/* Dark mode adjustment for hover bg */
:global(.dark) .portfolio-card:hover {
    background: #2f2f3a;
    border-color: var(--vp-c-brand-light);
}

.card-header {
    margin-bottom: 12px;
}

.project-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--color-primary);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s;
}

.project-title:hover {
    color: var(--vp-c-brand-dark);
}

.external-icon {
    font-size: 0.9em;
    opacity: 0.7;
}

.desc {
    color: var(--color-text-light);
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 20px;
    flex-grow: 1;
    /* Pushes footer down */
}

.tech-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
}

.tech-tag {
    font-size: 0.75rem;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 20px;
    background-color: rgba(52, 81, 178, 0.1);
    color: var(--vp-c-brand);
    transition: background-color 0.2s;
}

.portfolio-card:hover .tech-tag {
    background-color: rgba(52, 81, 178, 0.15);
}

.card-footer {
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    padding-top: 15px;
    margin-top: auto;
}

.github-link {
    font-size: 0.9rem;
    color: var(--color-text-light);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: color 0.2s;
    font-weight: 500;
}

.github-link:hover {
    color: var(--vp-c-brand);
    text-decoration: none;
}
</style>