<script setup>
import MovieSection from '@/components/MovieSection.vue'
import { movies } from '@/data/movies'
</script>

<template>
  <div class="page-wrapper">
    <div class="container page-header">
      <h1 class="page-title">Katalóg filmov</h1>
      <p class="page-subtitle">Prehľad všetkých dostupných titulov v databáze MovieBox.</p>
    </div>

    <MovieSection title="Všetky filmy" :movies="movies" />
  </div>
</template>

<style scoped>
.page-wrapper {
  padding-top: calc(var(--nav-height) + 40px);
}

.page-header {
  margin-bottom: 8px;
}

.page-title {
  font-size: clamp(1.85rem, 3.2vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 8px;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 0.95rem;
}
</style>
