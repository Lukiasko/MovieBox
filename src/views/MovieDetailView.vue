<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { movies } from '@/data/movies'
import { useUserMoviesStore } from '@/stores/userMovies'
import TrailerModal from '@/components/TrailerModal.vue'

const route = useRoute()
const userMoviesStore = useUserMoviesStore()
const isTrailerOpen = ref(false)

const movie = computed(() => {
  const movieId = Number(route.params.id)
  return movies.find((item) => item.id === movieId)
})

const hasTrailer = computed(() => Boolean(movie.value?.trailerUrl))
const isFavorite = computed(() => (movie.value ? userMoviesStore.isFavorite(movie.value.id) : false))
const isInWatchlist = computed(() =>
  movie.value ? userMoviesStore.isInWatchlist(movie.value.id) : false,
)

function openTrailer() {
  if (hasTrailer.value) {
    isTrailerOpen.value = true
  }
}

watch(
  () => route.params.id,
  () => {
    isTrailerOpen.value = false
  },
)
</script>

<template>
  <div v-if="movie" class="movie-detail">
    <div class="detail-backdrop">
      <img :src="movie.backdrop" :alt="movie.title" class="detail-backdrop__image" />
      <div class="detail-backdrop__scrim-horizontal"></div>
      <div class="detail-backdrop__scrim-vertical"></div>
    </div>

    <div class="container detail-container">
      <RouterLink to="/filmy" class="detail-back">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 6L9 12L15 18"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        Späť na filmy
      </RouterLink>

      <div class="detail-layout">
        <div class="detail-poster-col">
          <div class="detail-poster-wrap">
            <img
              :src="movie.poster"
              :alt="`Plagát filmu ${movie.title}`"
              class="detail-poster"
            />
          </div>
        </div>

        <div class="detail-info-col">
          <h1 class="detail-title">{{ movie.title }}</h1>
          <p class="detail-original-title">{{ movie.originalTitle }}</p>

          <div class="detail-meta">
            <span class="detail-rating">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  d="M12 2.5L14.95 8.48L21.55 9.44L16.77 14.09L17.9 20.66L12 17.56L6.1 20.66L7.23 14.09L2.45 9.44L9.05 8.48L12 2.5Z"
                />
              </svg>
              <strong>{{ movie.rating.toFixed(1) }}</strong>
              <span class="detail-rating-max">/ 10</span>
            </span>
            <span class="detail-dot" aria-hidden="true">·</span>
            <span>{{ movie.year }}</span>
            <span class="detail-dot" aria-hidden="true">·</span>
            <span>{{ movie.duration }}</span>
          </div>

          <div class="detail-genres" aria-label="Žánre">
            <v-chip
              v-for="genre in movie.genres"
              :key="genre"
              variant="outlined"
              size="small"
              rounded="lg"
              class="detail-genre"
            >
              {{ genre }}
            </v-chip>
          </div>

          <p class="detail-description">{{ movie.description }}</p>

          <div class="detail-credits">
            <span class="detail-credits__label">Režisér</span>
            <span class="detail-credits__value">{{ movie.director }}</span>
          </div>

          <div class="detail-actions">
            <button
              type="button"
              class="btn btn-primary"
              :class="{ 'btn-disabled': !hasTrailer }"
              :disabled="!hasTrailer"
              :title="hasTrailer ? 'Prehrať trailer' : 'Trailer zatiaľ nie je k dispozícii'"
              @click="openTrailer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5V18.5L18.5 12L8 5.5Z" />
              </svg>
              Prehrať trailer
            </button>

            <button
              type="button"
              class="btn btn-secondary"
              :class="{ 'btn-saved-favorite': isFavorite }"
              :aria-pressed="isFavorite"
              @click="userMoviesStore.toggleFavorite(movie.id)"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                :fill="isFavorite ? 'currentColor' : 'none'"
                aria-hidden="true"
              >
                <path
                  d="M12 20.25C12 20.25 4.5 15.2 4.5 9.5C4.5 6.8 6.6 4.75 9.2 4.75C10.75 4.75 11.65 5.5 12 6.2C12.35 5.5 13.25 4.75 14.8 4.75C17.4 4.75 19.5 6.8 19.5 9.5C19.5 15.2 12 20.25 12 20.25Z"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              {{ isFavorite ? 'Pridané do obľúbených' : 'Pridať do obľúbených' }}
            </button>

            <button
              type="button"
              class="btn btn-secondary"
              :class="{ 'btn-saved-watchlist': isInWatchlist }"
              :aria-pressed="isInWatchlist"
              @click="userMoviesStore.toggleWatchlist(movie.id)"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                :fill="isInWatchlist ? 'currentColor' : 'none'"
                aria-hidden="true"
              >
                <path
                  d="M6.5 4.75H17.5C18.05 4.75 18.5 5.2 18.5 5.75V20L12 16.2L5.5 20V5.75C5.5 5.2 5.95 4.75 6.5 4.75Z"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              {{ isInWatchlist ? 'Pridané do Watchlistu' : 'Pridať do Watchlistu' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <TrailerModal
      :is-open="isTrailerOpen"
      :trailer-url="movie.trailerUrl"
      :title="movie.title"
      @close="isTrailerOpen = false"
    />
  </div>

  <section v-else class="not-found container">
    <div class="not-found__card">
      <div class="not-found__icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="2.5"
            stroke="currentColor"
            stroke-width="1.8"
          />
          <path d="M9.5 9.5L14.5 14.5M14.5 9.5L9.5 14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      </div>
      <h1 class="not-found__title">Film sa nenašiel</h1>
      <p class="not-found__text">
        Požadovaný film v našom katalógu neexistuje alebo bola zadaná nesprávna adresa.
      </p>
      <div class="not-found__actions">
        <RouterLink to="/filmy" class="btn btn-primary">Prejsť na katalóg filmov</RouterLink>
        <RouterLink to="/" class="btn btn-secondary">Späť na domov</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.movie-detail {
  position: relative;
  padding-bottom: 64px;
}

.detail-backdrop {
  position: relative;
  height: 52vh;
  min-height: 360px;
  max-height: 540px;
  overflow: hidden;
  background-color: var(--bg-primary);
}

.detail-backdrop__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
}

.detail-backdrop__scrim-horizontal {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(11, 11, 15, 0.88) 0%,
    rgba(11, 11, 15, 0.45) 55%,
    rgba(11, 11, 15, 0.25) 100%
  );
}

.detail-backdrop__scrim-vertical {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(11, 11, 15, 0.55) 0%,
    rgba(11, 11, 15, 0.15) 35%,
    rgba(11, 11, 15, 0.82) 78%,
    var(--bg-primary) 100%
  );
}

.detail-container {
  position: relative;
  z-index: 2;
  margin-top: -210px;
}

.detail-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s var(--ease-out);
}

.detail-back:hover {
  color: var(--text-primary);
}

.detail-layout {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 44px;
  align-items: start;
}

.detail-poster-wrap {
  aspect-ratio: 2 / 3;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-strong);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
}

.detail-poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-info-col {
  padding-top: 24px;
}

.detail-title {
  font-size: clamp(2rem, 4vw, 3.1rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.detail-original-title {
  font-size: 1rem;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 0.95rem;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.detail-rating {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--rating-gold);
}

.detail-rating strong {
  color: var(--text-primary);
  font-weight: 700;
}

.detail-rating-max {
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.detail-dot {
  color: var(--text-muted);
}

.detail-genres {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.detail-genre {
  background-color: var(--bg-secondary);
  border-color: var(--border-subtle);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-primary);
}

.detail-description {
  font-size: 1.025rem;
  line-height: 1.72;
  color: #d4d4df;
  max-width: 64ch;
  margin-bottom: 24px;
}

.detail-credits {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 16px 0;
  margin-bottom: 28px;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.9375rem;
}

.detail-credits__label {
  color: var(--text-muted);
  font-weight: 500;
}

.detail-credits__value {
  color: var(--text-primary);
  font-weight: 600;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.btn-disabled:hover {
  background-color: var(--accent);
}

.btn-saved-favorite {
  background-color: rgba(229, 9, 20, 0.16);
  border-color: rgba(229, 9, 20, 0.55);
  color: #ff4d57;
}

.btn-saved-favorite:hover {
  background-color: rgba(229, 9, 20, 0.24);
  border-color: rgba(229, 9, 20, 0.75);
}

.btn-saved-watchlist {
  background-color: rgba(245, 197, 24, 0.14);
  border-color: rgba(245, 197, 24, 0.5);
  color: var(--rating-gold);
}

.btn-saved-watchlist:hover {
  background-color: rgba(245, 197, 24, 0.22);
  border-color: rgba(245, 197, 24, 0.7);
}

.not-found {
  padding-top: calc(var(--nav-height) + 64px);
  padding-bottom: 64px;
}

.not-found__card {
  max-width: 540px;
  margin: 0 auto;
  padding: 48px 32px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.not-found__icon {
  width: 54px;
  height: 54px;
  border-radius: 12px;
  background-color: rgba(229, 9, 20, 0.12);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.not-found__title {
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.not-found__text {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
  max-width: 40ch;
  margin-bottom: 8px;
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

@media (max-width: 860px) {
  .detail-container {
    margin-top: -150px;
  }

  .detail-layout {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .detail-poster-wrap {
    max-width: 220px;
  }

  .detail-info-col {
    padding-top: 0;
  }
}

@media (max-width: 540px) {
  .detail-backdrop {
    min-height: 280px;
    height: 38vh;
  }

  .detail-container {
    margin-top: -110px;
  }

  .detail-poster-wrap {
    max-width: 175px;
  }

  .detail-actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
