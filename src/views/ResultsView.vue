<script setup>
import { useRouter } from 'vue-router'
import { useVotingStore } from '../stores/voting.js'
import ResultBar from '../components/ResultBar.vue'

const router = useRouter()
const store = useVotingStore()

function handleNewVote() {
  store.resetVote()
  router.push({ name: 'voting' })
}
</script>

<template>
  <div class="results-view">
    <header class="results-view__header">
      <h1 class="results-view__title">{{ store.title }}</h1>
      <p class="results-view__subtitle">Resultados da votação</p>
    </header>

    <div class="results-view__list">
      <ResultBar
        v-for="option in store.resultsWithPercentage"
        :key="option.id"
        :option="option"
        :is-voted="store.votedOptionId === option.id"
      />
    </div>

    <div class="results-view__footer">
      <p class="results-view__total">
        Total: <strong>{{ store.totalVotes }}</strong> {{ store.totalVotes === 1 ? 'voto' : 'votos' }}
      </p>

      <div class="results-view__actions">
        <button class="btn btn--ghost" @click="handleNewVote">Nova Votação</button>
        <button
          v-if="!store.hasVoted"
          class="btn btn--primary"
          @click="router.push({ name: 'voting' })"
        >
          Voltar para Votação
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.results-view {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px 60px;
}

.results-view__header {
  text-align: center;
  margin-bottom: 36px;
}

.results-view__title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 4px;
}

.results-view__subtitle {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  margin: 0;
}

.results-view__list {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 20px 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  margin-bottom: 28px;
}

.results-view__footer {
  text-align: center;
}

.results-view__total {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin: 0 0 20px;
}

.results-view__actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 28px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn--primary {
  background: var(--color-primary);
  color: #fff;
}

.btn--primary:hover {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
}

.btn--ghost:hover {
  background: var(--color-border);
}
</style>
