<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  option: { type: Object, required: true },
  isVoted: { type: Boolean, default: false },
})

const animatedWidth = ref(0)

onMounted(() => {
  requestAnimationFrame(() => {
    animatedWidth.value = parseFloat(props.option.percentage)
  })
})
</script>

<template>
  <div class="result-bar" :class="{ 'result-bar--voted': isVoted }">
    <div class="result-bar__header">
      <span class="result-bar__label">
        {{ option.label }}
        <span v-if="isVoted" class="result-bar__badge">Seu voto</span>
      </span>
      <span class="result-bar__stats">
        {{ option.votes }} {{ option.votes === 1 ? 'voto' : 'votos' }} — {{ option.percentage }}%
      </span>
    </div>
    <div class="result-bar__track">
      <div
        class="result-bar__fill"
        :style="{ width: animatedWidth + '%' }"
      />
    </div>
  </div>
</template>

<style scoped>
.result-bar {
  padding: 14px 0;
}

.result-bar__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  gap: 12px;
}

.result-bar__label {
  font-weight: 500;
  color: var(--color-text);
  display: flex;
  align-items: center;
  gap: 8px;
}

.result-bar__badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: var(--color-primary);
  color: #fff;
  padding: 2px 8px;
  border-radius: 20px;
}

.result-bar__stats {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.result-bar__track {
  height: 12px;
  background: var(--color-border);
  border-radius: 6px;
  overflow: hidden;
}

.result-bar__fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-primary-light));
  border-radius: 6px;
  transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  min-width: 0;
}

.result-bar--voted .result-bar__track {
  box-shadow: 0 0 0 2px var(--color-primary-light);
}
</style>
