<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useVotingStore } from '../stores/voting.js'
import VoteOption from '../components/VoteOption.vue'
import ConfirmModal from '../components/ConfirmModal.vue'

const router = useRouter()
const store = useVotingStore()

const selectedId = ref(null)
const showModal = ref(false)

onMounted(() => {
  if (store.hasVoted) {
    router.replace({ name: 'results' })
  }
})

function openConfirmation() {
  if (selectedId.value) showModal.value = true
}

function confirmVote() {
  store.submitVote(selectedId.value)
  showModal.value = false
  router.push({ name: 'results' })
}

const selectedLabel = () => {
  const opt = store.options.find((o) => o.id === selectedId.value)
  return opt ? opt.label : ''
}
</script>

<template>
  <div class="voting-view">
    <header class="voting-view__header">
      <h1 class="voting-view__title">{{ store.title }}</h1>
      <p class="voting-view__description">{{ store.description }}</p>
    </header>

    <div class="voting-view__options">
      <VoteOption
        v-for="option in store.options"
        :key="option.id"
        :option="option"
        :selected="selectedId === option.id"
        @select="selectedId = $event"
      />
    </div>

    <button
      class="btn btn--primary btn--lg"
      :disabled="!selectedId"
      @click="openConfirmation"
    >
      Votar
    </button>

    <ConfirmModal
      :visible="showModal"
      :option-label="selectedLabel()"
      @confirm="confirmVote"
      @cancel="showModal = false"
    />
  </div>
</template>

<style scoped>
.voting-view {
  max-width: 560px;
  margin: 0 auto;
  padding: 40px 20px 60px;
}

.voting-view__header {
  text-align: center;
  margin-bottom: 36px;
}

.voting-view__title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 8px;
}

.voting-view__description {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  margin: 0;
}

.voting-view__options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.btn {
  display: block;
  width: 100%;
  padding: 14px 24px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn--primary {
  background: var(--color-primary);
  color: #fff;
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(79, 70, 229, 0.3);
}

.btn--primary:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn--lg {
  padding: 16px 24px;
  font-size: 1.05rem;
}
</style>
