<script setup></script>

<template>
  <section class="page-wrapper container">
    <div class="about-content">
      <h1 class="page-title">O nás</h1>
      <p class="about-text">
        MovieBox je miesto pre všetkých, ktorí majú radi dobré filmy. Na jednom mieste tu nájdeš
        prehľad populárnych aj najlepšie hodnotených titulov, základné informácie o každom filme a
        možnosť uložiť si vlastný zoznam na neskôr.
      </p>
      <p class="about-text">
        Cieľom je mať jednoduchý a prehľadný filmový katalóg bez zbytočných rušivých prvkov – len
        filmy, hodnotenia, tvoj watchlist a obľúbené tituly.
      </p>
    </div>
  </section>
</template>

<style scoped>
.page-wrapper {
  padding-top: calc(var(--nav-height) + 48px);
  padding-bottom: 64px;
}

.about-content {
  max-width: 640px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.page-title {
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
}

.about-text {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--text-secondary);
}
</style>
