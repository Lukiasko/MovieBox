<script setup>
import HeroBanner from '@/components/HeroBanner.vue'
import MovieSection from '@/components/MovieSection.vue'
import { featuredMovie, popularMovies, topRatedMovies } from '@/data/movies'
</script>

<template>
  <div class="home-view">
    <HeroBanner :movie="featuredMovie" />

    <div class="home-view__sections">
      <MovieSection title="Populárne filmy" :movies="popularMovies" view-all-to="/filmy" />
      <MovieSection title="Najlepšie hodnotené" :movies="topRatedMovies" view-all-to="/filmy" />
    </div>
  </div>
</template>

<style scoped>
.home-view__sections {
  margin-top: -12px;
  position: relative;
  z-index: 2;
}
</style>
