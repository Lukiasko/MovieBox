<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import MovieSection from '@/components/MovieSection.vue'
import SearchBar from '@/components/SearchBar.vue'
import { movies } from '@/data/movies'

const router = useRouter()
const searchQuery = ref('')
const selectedGenre = ref('')

const genres = [...new Set(movies.flatMap((movie) => movie.genres))]

const hasActiveFilters = computed(() => Boolean(searchQuery.value.trim() || selectedGenre.value))

const filteredMovies = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return movies.filter((movie) => {
    const matchesSearch =
      !query ||
      movie.title.toLowerCase().includes(query) ||
      movie.originalTitle.toLowerCase().includes(query)

    const matchesGenre = !selectedGenre.value || movie.genres.includes(selectedGenre.value)

    return matchesSearch && matchesGenre
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedGenre.value = ''
}

function openRandomMovie() {
  const list = filteredMovies.value.length > 0 ? filteredMovies.value : movies
  const randomIndex = Math.floor(Math.random() * list.length)
  const randomMovie = list[randomIndex]
  router.push(`/film/${randomMovie.id}`)
}
</script>

<template>
  <div class="page-wrapper">
    <div class="container page-header">
      <div class="page-header__top">
        <div>
          <h1 class="page-title">Katalóg filmov</h1>
          <p class="page-subtitle">Prehľad všetkých dostupných titulov v databáze MovieBox.</p>
        </div>

        <div class="page-header__controls">
          <SearchBar v-model="searchQuery" />
          <button
            type="button"
            class="btn btn-secondary random-btn"
            title="Nevieš, čo pozerať?"
            @click="openRandomMovie"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M16 3H21V8M4 20L21 3M21 16V21H16M15 15L21 21M4 4L9 9"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Náhodný film
          </button>
        </div>
      </div>

      <div class="filters-bar">
        <div class="genre-list" role="group" aria-label="Filter podľa žánru">
          <button
            type="button"
            class="genre-btn"
            :class="{ 'genre-btn--active': selectedGenre === '' }"
            @click="selectedGenre = ''"
          >
            Všetky
          </button>

          <button
            v-for="genre in genres"
            :key="genre"
            type="button"
            class="genre-btn"
            :class="{ 'genre-btn--active': selectedGenre === genre }"
            @click="selectedGenre = genre"
          >
            {{ genre }}
          </button>
        </div>

        <button
          v-if="hasActiveFilters"
          type="button"
          class="clear-filters-btn"
          @click="resetFilters"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          Vymazať filtre
        </button>
      </div>
    </div>

    <MovieSection
      v-if="filteredMovies.length > 0"
      :title="hasActiveFilters ? `Nájdené filmy (${filteredMovies.length})` : 'Všetky filmy'"
      :movies="filteredMovies"
    />

    <div v-else class="container no-results-wrap">
      <div class="no-results">
        <h2>Žiadne filmy sa nenašli</h2>
        <p>Skús upraviť hľadaný názov alebo vybrať iný žáner.</p>
        <button type="button" class="btn btn-secondary" @click="resetFilters">
          Vymazať všetky filtre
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

.page-header__controls {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 610px;
  justify-content: flex-end;
}

.random-btn {
  height: 46px;
  flex-shrink: 0;
  white-space: nowrap;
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

.filters-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border-subtle);
}

.genre-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.genre-btn {
  padding: 7px 14px;
  border-radius: var(--radius-sm);
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition:
    background-color 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}

.genre-btn:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.genre-btn--active {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
}

.genre-btn--active:hover {
  background-color: var(--accent-hover);
  border-color: var(--accent-hover);
  color: #ffffff;
}

.clear-filters-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition:
    background-color 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}

.clear-filters-btn:hover {
  background-color: rgba(255, 255, 255, 0.06);
  border-color: var(--border-strong);
  color: var(--text-primary);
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

  .page-header__controls {
    max-width: none;
    justify-content: flex-start;
  }
}

@media (max-width: 540px) {
  .page-header__controls {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
