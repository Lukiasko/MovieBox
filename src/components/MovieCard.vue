<script setup>
defineProps({
  movie: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="`/film/${movie.id}`" class="movie-card">
    <div class="movie-card__poster-wrap">
      <img
        :src="movie.poster"
        :alt="`Plagát filmu ${movie.title}`"
        class="movie-card__poster"
        loading="lazy"
      />

      <div class="movie-card__rating" aria-label="Hodnotenie">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            d="M12 2.5L14.95 8.48L21.55 9.44L16.77 14.09L17.9 20.66L12 17.56L6.1 20.66L7.23 14.09L2.45 9.44L9.05 8.48L12 2.5Z"
          />
        </svg>
        <span>{{ movie.rating.toFixed(1) }}</span>
      </div>

      <div class="movie-card__overlay">
        <span class="movie-card__duration">{{ movie.duration }}</span>
        <span class="movie-card__director">{{ movie.director }}</span>
      </div>
    </div>

    <div class="movie-card__info">
      <h3 class="movie-card__title" :title="movie.title">{{ movie.title }}</h3>
      <p class="movie-card__meta">
        <span>{{ movie.year }}</span>
        <span class="movie-card__sep" aria-hidden="true">·</span>
        <span>{{ movie.genres.slice(0, 2).join(', ') }}</span>
      </p>
    </div>
  </RouterLink>
</template>

<style scoped>
.movie-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
}

.movie-card__poster-wrap {
  position: relative;
  aspect-ratio: 2 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  transition:
    border-color 0.3s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.movie-card:hover .movie-card__poster-wrap {
  border-color: rgba(255, 255, 255, 0.22);
  transform: translateY(-4px);
}

.movie-card__poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s var(--ease-out);
}

.movie-card:hover .movie-card__poster {
  transform: scale(1.045);
}

.movie-card__rating {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 6px;
  background-color: rgba(11, 11, 15, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--rating-gold);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.movie-card__rating span {
  color: var(--text-primary);
}

.movie-card__overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2px;
  padding: 14px;
  background: linear-gradient(
    180deg,
    rgba(11, 11, 15, 0) 45%,
    rgba(11, 11, 15, 0.88) 100%
  );
  opacity: 0;
  transition: opacity 0.28s var(--ease-out);
}

.movie-card:hover .movie-card__overlay {
  opacity: 1;
}

.movie-card__duration {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.movie-card__director {
  font-size: 0.75rem;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.movie-card__info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 0 2px;
}

.movie-card__title {
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.2s var(--ease-out);
}

.movie-card:hover .movie-card__title {
  color: #ffffff;
}

.movie-card__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8125rem;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
}

.movie-card__sep {
  color: var(--text-muted);
}
</style>
