<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="app-shell">
    <nav class="app-nav">
      <div class="app-nav__inner">
        <RouterLink to="/votar" class="app-nav__brand">
          🗳️ Votação
        </RouterLink>
        <div class="app-nav__links">
          <RouterLink to="/votar" class="app-nav__link">Votar</RouterLink>
          <RouterLink to="/resultados" class="app-nav__link">Resultados</RouterLink>
        </div>
      </div>
    </nav>

    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="slide" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}

.app-nav {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.app-nav__inner {
  max-width: 700px;
  margin: 0 auto;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.app-nav__brand {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--color-text);
}

.app-nav__links {
  display: flex;
  gap: 8px;
}

.app-nav__link {
  padding: 6px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: all 0.2s ease;
}

.app-nav__link:hover {
  background: var(--color-primary-hover-bg);
  color: var(--color-primary);
}

.app-nav__link.router-link-active {
  background: var(--color-primary-hover-bg);
  color: var(--color-primary);
}
</style>
