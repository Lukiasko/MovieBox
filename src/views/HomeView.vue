<script setup>
import { useRouter } from 'vue-router'
import HeroBanner from '@/components/HeroBanner.vue'
import MovieSection from '@/components/MovieSection.vue'
import { featuredMovie, movies, popularMovies, topRatedMovies } from '@/data/movies'

const router = useRouter()

function openRandomMovie() {
  const randomIndex = Math.floor(Math.random() * movies.length)
  const randomMovie = movies[randomIndex]
  router.push(`/film/${randomMovie.id}`)
}
</script>

<template>
  <div class="home-view">
    <HeroBanner :movie="featuredMovie" />

    <div class="home-view__sections">
      <MovieSection title="Populárne filmy" :movies="popularMovies" view-all-to="/filmy" />
      <MovieSection title="Najlepšie hodnotené" :movies="topRatedMovies" view-all-to="/filmy" />

      <section class="random-strip container" aria-label="Náhodný výber filmu">
        <div class="random-strip__box">
          <div>
            <h2 class="random-strip__title">Nevieš, čo pozerať?</h2>
            <p class="random-strip__text">
              Nechaj výber na náhodu a otvor si jeden z filmov v našom katalógu.
            </p>
          </div>

          <button type="button" class="btn btn-primary" @click="openRandomMovie">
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
      </section>
    </div>
  </div>
</template>

<style scoped>
.home-view__sections {
  margin-top: -12px;
  position: relative;
  z-index: 2;
}

.random-strip {
  padding-top: 12px;
  padding-bottom: 16px;
}

.random-strip__box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.random-strip__title {
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.random-strip__text {
  font-size: 0.9375rem;
  color: var(--text-secondary);
}

@media (max-width: 680px) {
  .random-strip__box {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px 20px;
  }
}
</style>
