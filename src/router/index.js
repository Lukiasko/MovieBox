import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import MoviesView from '@/views/MoviesView.vue'
import WatchlistView from '@/views/WatchlistView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import AboutView from '@/views/AboutView.vue'
import MovieDetailView from '@/views/MovieDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/filmy',
      name: 'movies',
      component: MoviesView,
    },
    {
      path: '/film/:id',
      name: 'movie-detail',
      component: MovieDetailView,
    },
    {
      path: '/watchlist',
      name: 'watchlist',
      component: WatchlistView,
    },
    {
      path: '/oblubene',
      name: 'favorites',
      component: FavoritesView,
    },
    {
      path: '/o-nas',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
