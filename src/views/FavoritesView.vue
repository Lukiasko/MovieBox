<script setup></script>

<template>
  <section class="page-wrapper container">
    <div class="page-header">
      <h1 class="page-title">Obľúbené filmy</h1>
      <p class="page-subtitle">Tvoja osobná zbierka najlepších filmov, ku ktorým sa rád vraciaš.</p>
    </div>

    <div class="empty-card">
      <h2>Zatiaľ nemáš žiadne obľúbené filmy</h2>
      <p>
        Keď doplníme stavovú logiku v Pinia, všetky označené obľúbené filmy sa ti uložia priamo do
        prehliadača.
      </p>
      <RouterLink to="/filmy" class="btn btn-primary">Vybrať filmy</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.page-wrapper {
  padding-top: calc(var(--nav-height) + 40px);
  padding-bottom: 48px;
}

.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: clamp(1.85rem, 3.2vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 8px;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.empty-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 48px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.empty-card h2 {
  font-size: 1.25rem;
  font-weight: 700;
}

.empty-card p {
  max-width: 46ch;
  color: var(--text-secondary);
  font-size: 0.9375rem;
  margin-bottom: 8px;
}
</style>
