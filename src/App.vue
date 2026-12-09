<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<template>
  <v-app>
    <div class="app-shell">
      <AppNavbar />
      <main class="app-main">
        <RouterView />
      </main>
      <AppFooter />
    </div>
  </v-app>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-main {
  flex: 1;
}
</style>
