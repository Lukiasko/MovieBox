<script setup></script>

<template>
  <section class="not-found container">
    <div class="not-found__card">
      <p class="not-found__code">404</p>
      <h1 class="not-found__title">Stránka sa nenašla</h1>
      <p class="not-found__text">
        Adresa, ktorú hľadáš, neexistuje alebo bola presunutá.
      </p>
      <div class="not-found__actions">
        <RouterLink to="/" class="btn btn-primary">Späť na domov</RouterLink>
        <RouterLink to="/filmy" class="btn btn-secondary">Prejsť na filmy</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  padding-top: calc(var(--nav-height) + 64px);
  padding-bottom: 64px;
}

.not-found__card {
  max-width: 520px;
  margin: 0 auto;
  padding: 52px 32px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.not-found__code {
  font-size: 3.25rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--accent);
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
  max-width: 38ch;
  margin-bottom: 8px;
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}
</style>
