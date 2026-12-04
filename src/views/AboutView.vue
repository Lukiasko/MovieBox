<script setup></script>

<template>
  <section class="page-wrapper container">
    <div class="about-layout">
      <div>
        <p class="about-eyebrow">O projekte</p>
        <h1 class="page-title">MovieBox</h1>
        <p class="about-lead">
          MovieBox je webová aplikácia na prehliadanie filmov, správu osobného watchlistu a
          ukladanie obľúbených titulov. Vznikla ako semestrálny projekt z predmetu Frontendové
          technológie.
        </p>
      </div>

      <div class="about-grid">
        <article class="info-card">
          <h2>Vue 3 & Composition API</h2>
          <p>
            Aplikácia je postavená na modernom Vue 3 s využitím Composition API a znovupoužiteľných
            komponentov.
          </p>
        </article>

        <article class="info-card">
          <h2>Vue Router & Pinia</h2>
          <p>
            Plynulé prepínanie podstránok zabezpečuje Vue Router a stav aplikácie spravuje Pinia s
            ukladaním do localStorage.
          </p>
        </article>

        <article class="info-card">
          <h2>Tmavý responzívny dizajn</h2>
          <p>
            Rozhranie je navrhnuté s dôrazom na čitateľnosť, filmové plagáty a pohodlné používanie
            na počítači aj mobile.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-wrapper {
  padding-top: calc(var(--nav-height) + 48px);
  padding-bottom: 48px;
}

.about-layout {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.about-eyebrow {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 10px;
}

.page-title {
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
}

.about-lead {
  max-width: 64ch;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.info-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 24px;
}

.info-card h2 {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.info-card p {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

@media (max-width: 820px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
