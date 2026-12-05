<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useUserMoviesStore } from '@/stores/userMovies'

const route = useRoute()
const userMoviesStore = useUserMoviesStore()

const navLinks = computed(() => [
  { name: 'Domov', to: '/', count: 0 },
  { name: 'Filmy', to: '/filmy', count: 0 },
  { name: 'Watchlist', to: '/watchlist', count: userMoviesStore.watchlistIds.length },
  { name: 'Obľúbené', to: '/oblubene', count: userMoviesStore.favoriteIds.length },
  { name: 'O nás', to: '/o-nas', count: 0 },
])
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false
  },
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar" :class="{ 'navbar--scrolled': isScrolled || isMobileMenuOpen }">
    <div class="container navbar__inner">
      <RouterLink to="/" class="brand" aria-label="MovieBox — Domov">
        <span class="brand__mark" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="2.5" y="4" width="19" height="16" rx="2.5" stroke="currentColor" stroke-width="2" />
            <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" />
          </svg>
        </span>
        <span class="brand__wordmark">MOVIE<span>BOX</span></span>
      </RouterLink>

      <nav class="nav-desktop" aria-label="Hlavná navigácia">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          exact-active-class="nav-link--active"
        >
          {{ link.name }}
          <span v-if="link.count > 0" class="nav-badge">{{ link.count }}</span>
        </RouterLink>
      </nav>

      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="isMobileMenuOpen"
        aria-label="Otvoriť alebo zavrieť menu"
        @click="toggleMobileMenu"
      >
        <svg v-if="!isMobileMenuOpen" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 7H20M4 12H20M4 17H20"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
        <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M6 6L18 18M18 6L6 18"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </div>

    <transition name="mobile-menu">
      <nav v-if="isMobileMenuOpen" class="nav-mobile" aria-label="Mobilná navigácia">
        <div class="container nav-mobile__list">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="nav-mobile__link"
            exact-active-class="nav-mobile__link--active"
          >
            <span>{{ link.name }}</span>
            <span v-if="link.count > 0" class="nav-badge">{{ link.count }}</span>
          </RouterLink>
        </div>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: linear-gradient(180deg, rgba(11, 11, 15, 0.85) 0%, rgba(11, 11, 15, 0) 100%);
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.25s var(--ease-out),
    border-color 0.25s var(--ease-out),
    backdrop-filter 0.25s var(--ease-out);
}

.navbar--scrolled {
  background: rgba(11, 11, 15, 0.92);
  backdrop-filter: blur(14px);
  border-bottom-color: var(--border-subtle);
}

.navbar__inner {
  height: var(--nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand__mark {
  width: 32px;
  height: 32px;
  border-radius: 7px;
  background-color: var(--accent);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.brand__wordmark {
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--text-primary);
}

.brand__wordmark span {
  color: var(--accent);
}

.nav-desktop {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s var(--ease-out);
}

.nav-badge {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background-color: rgba(229, 9, 20, 0.18);
  color: #ff6b72;
  font-size: 0.72rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
}

.nav-link:hover {
  color: var(--text-primary);
}

.nav-link--active {
  color: var(--text-primary);
  font-weight: 600;
}

.nav-link--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  border-radius: 2px;
  background-color: var(--accent);
}

.menu-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  transition: background-color 0.2s var(--ease-out);
}

.menu-toggle:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.nav-mobile {
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.nav-mobile__list {
  display: flex;
  flex-direction: column;
  padding-top: 12px;
  padding-bottom: 16px;
  gap: 4px;
}

.nav-mobile__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition:
    background-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}

.nav-mobile__link:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.nav-mobile__link--active {
  background-color: rgba(229, 9, 20, 0.12);
  color: var(--text-primary);
  font-weight: 600;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition:
    opacity 0.2s var(--ease-out),
    transform 0.2s var(--ease-out);
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 768px) {
  .nav-desktop {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }
}
</style>
