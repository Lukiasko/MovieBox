import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { movies } from '@/data/movies'

const FAVORITES_KEY = 'moviebox_favorites'
const WATCHLIST_KEY = 'moviebox_watchlist'

function loadSavedIds(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useUserMoviesStore = defineStore('userMovies', () => {
  const favoriteIds = ref(loadSavedIds(FAVORITES_KEY))
  const watchlistIds = ref(loadSavedIds(WATCHLIST_KEY))

  watch(
    favoriteIds,
    (ids) => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids))
    },
    { deep: true },
  )

  watch(
    watchlistIds,
    (ids) => {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(ids))
    },
    { deep: true },
  )

  const favoriteMovies = computed(() =>
    movies.filter((movie) => favoriteIds.value.includes(movie.id)),
  )

  const watchlistMovies = computed(() =>
    movies.filter((movie) => watchlistIds.value.includes(movie.id)),
  )

  function isFavorite(movieId) {
    return favoriteIds.value.includes(movieId)
  }

  function isInWatchlist(movieId) {
    return watchlistIds.value.includes(movieId)
  }

  function toggleFavorite(movieId) {
    if (isFavorite(movieId)) {
      favoriteIds.value = favoriteIds.value.filter((id) => id !== movieId)
    } else {
      favoriteIds.value.push(movieId)
    }
  }

  function toggleWatchlist(movieId) {
    if (isInWatchlist(movieId)) {
      watchlistIds.value = watchlistIds.value.filter((id) => id !== movieId)
    } else {
      watchlistIds.value.push(movieId)
    }
  }

  return {
    favoriteIds,
    watchlistIds,
    favoriteMovies,
    watchlistMovies,
    isFavorite,
    isInWatchlist,
    toggleFavorite,
    toggleWatchlist,
  }
})
