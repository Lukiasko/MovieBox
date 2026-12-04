<script setup>
import MovieCard from './MovieCard.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  movies: {
    type: Array,
    required: true,
  },
  viewAllTo: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="movie-section">
    <div class="container">
      <div class="movie-section__header">
        <div class="movie-section__title-group">
          <span class="movie-section__accent" aria-hidden="true"></span>
          <h2 class="movie-section__title">{{ title }}</h2>
        </div>

        <RouterLink v-if="viewAllTo" :to="viewAllTo" class="movie-section__link">
          Zobraziť všetky
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 6L15 12L9 18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </RouterLink>
      </div>

      <div class="movie-grid">
        <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.movie-section {
  padding: 36px 0 44px;
}

.movie-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.movie-section__title-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.movie-section__accent {
  width: 3px;
  height: 22px;
  border-radius: 2px;
  background-color: var(--accent);
}

.movie-section__title {
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.movie-section__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s var(--ease-out);
}

.movie-section__link:hover {
  color: var(--text-primary);
}

.movie-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1180px) {
  .movie-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .movie-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 540px) {
  .movie-section {
    padding: 28px 0 32px;
  }

  .movie-section__title {
    font-size: 1.25rem;
  }

  .movie-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
}
</style>
