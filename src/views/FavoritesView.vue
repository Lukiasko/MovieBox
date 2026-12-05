<script setup>
import MovieCard from '@/components/MovieCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useUserMoviesStore } from '@/stores/userMovies'

const userMoviesStore = useUserMoviesStore()
</script>

<template>
  <section class="page-wrapper container">
    <div class="page-header">
      <div>
        <h1 class="page-title">Obľúbené filmy</h1>
        <p class="page-subtitle">
          Tvoja osobná zbierka najlepších filmov, ku ktorým sa rád vraciaš.
        </p>
      </div>
      <p v-if="userMoviesStore.favoriteMovies.length > 0" class="page-count">
        Uložené: <strong>{{ userMoviesStore.favoriteMovies.length }}</strong>
      </p>
    </div>

    <div v-if="userMoviesStore.favoriteMovies.length > 0" class="saved-grid">
      <div v-for="movie in userMoviesStore.favoriteMovies" :key="movie.id" class="saved-item">
        <MovieCard :movie="movie" />
        <button
          type="button"
          class="remove-btn"
          @click="userMoviesStore.toggleFavorite(movie.id)"
        >
          Odobrať z obľúbených
        </button>
      </div>
    </div>

    <EmptyState
      v-else
      title="Zatiaľ nemáš žiadne obľúbené filmy"
      description="Označ si filmy, ktoré sa ti páčili, a nájdeš ich tu všetky na jednom mieste."
      button-text="Vybrať filmy"
      button-to="/filmy"
    >
      <template #icon>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 20.25C12 20.25 4.5 15.2 4.5 9.5C4.5 6.8 6.6 4.75 9.2 4.75C10.75 4.75 11.65 5.5 12 6.2C12.35 5.5 13.25 4.75 14.8 4.75C17.4 4.75 19.5 6.8 19.5 9.5C19.5 15.2 12 20.25 12 20.25Z"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </template>
    </EmptyState>
  </section>
</template>

<style scoped>
.page-wrapper {
  padding-top: calc(var(--nav-height) + 40px);
  padding-bottom: 56px;
}

.page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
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

.page-count {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.page-count strong {
  color: var(--text-primary);
}

.saved-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 20px;
}

.saved-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.remove-btn {
  width: 100%;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition:
    background-color 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}

.remove-btn:hover {
  background-color: rgba(229, 9, 20, 0.14);
  border-color: rgba(229, 9, 20, 0.4);
  color: #ff6b72;
}

@media (max-width: 1180px) {
  .saved-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .saved-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 540px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .saved-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
}
</style>
