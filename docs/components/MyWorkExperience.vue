<script lang="ts" setup>

interface WorkExperience {
    company: string;
    description?: string;
    position: string;
    start_date: string;
    end_date: string;
    summary: string;
}


const workExperiences: WorkExperience[] = [
    {
        company: 'Mekari',
        position: 'Frontend Developer',
        start_date: '2022',
        end_date: 'Current',
        summary: '3+ years',
    },
    {
        company: 'Metranet by Telkom Indonesia',
        description: '(Vutura / ChatAja)',
        position: 'Frontend Developer',
        start_date: '2019',
        end_date: '2021',
        summary: '2+ years',
    },
    {
        company: 'Fujitsu Indonesia',
        position: 'ERP Consultant',
        start_date: '2013',
        end_date: '2019',
        summary: '6+ years',
    },
]
</script>

<template>
    <main class="page">
        <div class="timeline">
            <div class="timeline-item animate-fade-up" v-for="(job, index) in workExperiences" :key="job.company"
                :style="{ animationDelay: `${index * 150}ms` }">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <div class="job-header">
                        <h4 class="company">{{ job.company }}</h4>
                        <span class="duration-badge">{{ job.start_date }} - {{ job.end_date }}</span>
                    </div>

                    <h5 class="position">{{ job.position }}</h5>
                    <p v-if="job.description" class="job-meta">{{ job.description }}</p>

                    <div class="duration-summary">
                        <span class="icon">⏱</span> {{ job.summary }}
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped>
.page {
    margin: 0 auto;
    padding: 20px 0;
    max-width: 800px;
}

.timeline {
    position: relative;
    padding-left: 30px;
}

/* The vertical line */
.timeline::before {
    content: '';
    position: absolute;
    left: 0;
    top: 10px;
    bottom: 20px;
    width: 2px;
    background: linear-gradient(to bottom, var(--vp-c-brand-light), transparent);
}

.timeline-item {
    position: relative;
    margin-bottom: 40px;
}

.timeline-marker {
    position: absolute;
    left: -35px;
    /* Adjust based on padding of timeline */
    top: 5px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: var(--vp-c-brand);
    border: 2px solid white;
    box-shadow: 0 0 0 3px rgba(52, 81, 178, 0.2);
    z-index: 2;
    transition: all 0.3s ease;
}

.timeline-item:hover .timeline-marker {
    background-color: var(--color-accent);
    transform: scale(1.3);
    box-shadow: 0 0 0 5px rgba(255, 174, 0, 0.2);
}

.timeline-content {
    background: var(--vp-c-bg-soft);
    padding: 20px;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    transition: all 0.3s ease;
    border-left: 3px solid transparent;
}

.timeline-item:hover .timeline-content {
    transform: translateX(5px);
    box-shadow: var(--shadow-md);
    border-left-color: var(--vp-c-brand);
    background: white;
}

:global(.dark) .timeline-item:hover .timeline-content {
    background: #2f2f3a;
}

.job-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    flex-wrap: wrap;
    gap: 10px;
}

.company {
    font-size: 1.2rem;
    font-weight: 700;
    margin: 0;
    color: var(--color-primary);
}

.duration-badge {
    font-size: 0.85rem;
    background: rgba(52, 81, 178, 0.1);
    color: var(--vp-c-brand);
    padding: 4px 10px;
    border-radius: 12px;
    font-weight: 600;
}

.position {
    font-size: 1.1rem;
    margin: 0 0 8px 0;
    color: var(--color-text-light);
    font-weight: 500;
}

.job-meta {
    font-size: 0.95rem;
    color: var(--color-text-light);
    margin: 0 0 12px 0;
    font-style: italic;
}

.duration-summary {
    font-size: 0.9rem;
    color: var(--color-text-light);
    display: flex;
    align-items: center;
    gap: 6px;
}

.icon {
    opacity: 0.7;
}

@media (max-width: 600px) {
    .job-header {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>