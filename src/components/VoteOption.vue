<script setup>
defineProps({
  option: { type: Object, required: true },
  selected: { type: Boolean, default: false },
})

defineEmits(['select'])
</script>

<template>
  <button
    class="vote-option"
    :class="{ 'vote-option--selected': selected }"
    @click="$emit('select', option.id)"
  >
    <span class="vote-option__radio">
      <span v-if="selected" class="vote-option__radio-dot" />
    </span>
    <span class="vote-option__label">{{ option.label }}</span>
  </button>
</template>

<style scoped>
.vote-option {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 16px 20px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
  color: var(--color-text);
  text-align: left;
}

.vote-option:hover {
  border-color: var(--color-primary-light);
  background: var(--color-primary-hover-bg);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.1);
}

.vote-option--selected {
  border-color: var(--color-primary);
  background: var(--color-primary-hover-bg);
  box-shadow: 0 4px 16px rgba(79, 70, 229, 0.15);
}

.vote-option__radio {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color 0.2s ease;
}

.vote-option--selected .vote-option__radio {
  border-color: var(--color-primary);
}

.vote-option__radio-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-primary);
  animation: scale-in 0.2s ease;
}

.vote-option__label {
  font-weight: 500;
}

@keyframes scale-in {
  from { transform: scale(0); }
  to { transform: scale(1); }
}
</style>
