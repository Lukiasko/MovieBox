<script setup>
import { computed } from 'vue'
import { useUserMoviesStore } from '@/stores/userMovies'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const userMoviesStore = useUserMoviesStore()
const isInWatchlist = computed(() => userMoviesStore.isInWatchlist(props.movie.id))
</script>

<template>
  <section class="hero" aria-label="Odporúčaný film">
    <div class="hero__backdrop">
      <img :src="movie.backdrop" :alt="movie.title" class="hero__image" />
      <div class="hero__scrim-horizontal"></div>
      <div class="hero__scrim-vertical"></div>
    </div>

    <div class="container hero__content">
      <div class="hero__inner">
        <div class="hero__eyebrow">
          <span class="hero__eyebrow-line"></span>
          <span>Odporúčaný film</span>
        </div>

        <h1 class="hero__title">{{ movie.title }}</h1>

        <div class="hero__meta">
          <span class="hero__rating">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 2.5L14.95 8.48L21.55 9.44L16.77 14.09L17.9 20.66L12 17.56L6.1 20.66L7.23 14.09L2.45 9.44L9.05 8.48L12 2.5Z"
              />
            </svg>
            <strong>{{ movie.rating.toFixed(1) }}</strong>
            <span class="hero__rating-max">/ 10</span>
          </span>
          <span class="hero__dot" aria-hidden="true">·</span>
          <span>{{ movie.year }}</span>
          <span class="hero__dot" aria-hidden="true">·</span>
          <span>{{ movie.duration }}</span>
          <span class="hero__dot" aria-hidden="true">·</span>
          <span>{{ movie.genres.join(', ') }}</span>
        </div>

        <p class="hero__description">{{ movie.description }}</p>

        <p class="hero__director">
          Réžia: <span>{{ movie.director }}</span>
        </p>

        <div class="hero__actions">
          <RouterLink :to="`/film/${movie.id}`" class="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5V18.5L18.5 12L8 5.5Z" />
            </svg>
            Detail filmu
          </RouterLink>
          <button
            type="button"
            class="btn btn-secondary"
            :class="{ 'hero__btn-saved': isInWatchlist }"
            :aria-pressed="isInWatchlist"
            @click="userMoviesStore.toggleWatchlist(movie.id)"
          >
            <svg
              v-if="isInWatchlist"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12.5L9.5 17L19 7.5"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 5V19M5 12H19"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            {{ isInWatchlist ? 'Pridané do Watchlistu' : 'Do watchlistu' }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 76vh;
  max-height: 820px;
  display: flex;
  align-items: flex-end;
  padding-top: calc(var(--nav-height) + 48px);
  padding-bottom: 72px;
  overflow: hidden;
  background-color: var(--bg-primary);
}

.hero__backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  transform: scale(1.01);
}

.hero__scrim-horizontal {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(11, 11, 15, 0.94) 0%,
    rgba(11, 11, 15, 0.76) 42%,
    rgba(11, 11, 15, 0.25) 75%,
    rgba(11, 11, 15, 0.15) 100%
  );
}

.hero__scrim-vertical {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(11, 11, 15, 0.45) 0%,
    rgba(11, 11, 15, 0) 30%,
    rgba(11, 11, 15, 0.65) 78%,
    var(--bg-primary) 100%
  );
}

.hero__content {
  position: relative;
  z-index: 1;
}

.hero__inner {
  max-width: 600px;
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.hero__eyebrow-line {
  width: 24px;
  height: 2px;
  background-color: var(--accent);
}

.hero__title {
  font-size: clamp(2.25rem, 4.8vw, 3.75rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 18px;
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  font-size: 0.9375rem;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.hero__rating {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--rating-gold);
}

.hero__rating strong {
  color: var(--text-primary);
  font-weight: 700;
}

.hero__rating-max {
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.hero__dot {
  color: var(--text-muted);
}

.hero__description {
  font-size: 1rem;
  line-height: 1.65;
  color: #d0d0dc;
  margin-bottom: 14px;
  max-width: 54ch;
}

.hero__director {
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-bottom: 28px;
}

.hero__director span {
  color: var(--text-secondary);
  font-weight: 500;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.hero__btn-saved {
  background-color: rgba(245, 197, 24, 0.14);
  border-color: rgba(245, 197, 24, 0.5);
  color: var(--rating-gold);
}

.hero__btn-saved:hover {
  background-color: rgba(245, 197, 24, 0.22);
  border-color: rgba(245, 197, 24, 0.7);
}

@media (max-width: 768px) {
  .hero {
    min-height: 68vh;
    padding-bottom: 48px;
  }

  .hero__scrim-horizontal {
    background: linear-gradient(
      90deg,
      rgba(11, 11, 15, 0.88) 0%,
      rgba(11, 11, 15, 0.65) 100%
    );
  }

  .hero__description {
    font-size: 0.9375rem;
  }
}
</style>
