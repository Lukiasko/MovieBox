<script setup>
import { computed, ref } from 'vue'
import MovieSection from '@/components/MovieSection.vue'
import SearchBar from '@/components/SearchBar.vue'
import { movies } from '@/data/movies'

const searchQuery = ref('')

const filteredMovies = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return movies

  return movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(query) ||
      movie.originalTitle.toLowerCase().includes(query),
  )
})
</script>

<template>
  <div class="page-wrapper">
    <div class="container page-header">
      <div class="page-header__top">
        <div>
          <h1 class="page-title">Katalóg filmov</h1>
          <p class="page-subtitle">Prehľad všetkých dostupných titulov v databáze MovieBox.</p>
        </div>

        <SearchBar v-model="searchQuery" />
      </div>
    </div>

    <MovieSection
      v-if="filteredMovies.length > 0"
      :title="searchQuery.trim() ? `Výsledky vyhľadávania (${filteredMovies.length})` : 'Všetky filmy'"
      :movies="filteredMovies"
    />

    <div v-else class="container no-results-wrap">
      <div class="no-results">
        <h2>Žiadne filmy sa nenašli</h2>
        <p>Pre výraz „{{ searchQuery }}“ sme nenašli žiadny film.</p>
        <button type="button" class="btn btn-secondary" @click="searchQuery = ''">
          Zrušiť vyhľadávanie
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  padding-top: calc(var(--nav-height) + 40px);
  padding-bottom: 48px;
}

.page-header {
  margin-bottom: 8px;
}

.page-header__top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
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

.no-results-wrap {
  padding-top: 32px;
}

.no-results {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 48px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.no-results h2 {
  font-size: 1.25rem;
  font-weight: 700;
}

.no-results p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 8px;
}

@media (max-width: 820px) {
  .page-header__top {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
