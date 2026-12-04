<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <RouterLink to="/" class="brand">
            <span class="brand__mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect
                  x="2.5"
                  y="4"
                  width="19"
                  height="16"
                  rx="2.5"
                  stroke="currentColor"
                  stroke-width="2"
                />
                <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" />
              </svg>
            </span>
            <span class="brand__wordmark">MOVIE<span>BOX</span></span>
          </RouterLink>
          <p class="footer__tagline">
            Prehľadný filmový katalóg pre objavovanie, hodnotenie a ukladanie obľúbených filmov.
          </p>
        </div>

        <div class="footer__col">
          <h3 class="footer__heading">Navigácia</h3>
          <ul class="footer__links">
            <li><RouterLink to="/">Domov</RouterLink></li>
            <li><RouterLink to="/filmy">Filmy</RouterLink></li>
            <li><RouterLink to="/watchlist">Watchlist</RouterLink></li>
            <li><RouterLink to="/oblubene">Obľúbené</RouterLink></li>
            <li><RouterLink to="/o-nas">O nás</RouterLink></li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__heading">O aplikácii</h3>
          <p class="footer__note">
            Semestrálny projekt z predmetu Frontendové technológie vytvorený vo Vue 3 s dôrazom na
            čistý dizajn a responzivitu.
          </p>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© {{ currentYear }} MovieBox. Všetky práva vyhradené.</p>
        <p class="footer__tech">Vue 3 · Vue Router · Pinia</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 48px;
  background-color: #08080c;
  border-top: 1px solid var(--border-subtle);
  padding: 56px 0 28px;
}

.footer__top {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.2fr;
  gap: 48px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--border-subtle);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.brand__mark {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background-color: var(--accent);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.brand__wordmark {
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--text-primary);
}

.brand__wordmark span {
  color: var(--accent);
}

.footer__tagline,
.footer__note {
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 34ch;
}

.footer__heading {
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-primary);
  margin-bottom: 14px;
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer__links a {
  font-size: 0.875rem;
  color: var(--text-secondary);
  transition: color 0.2s var(--ease-out);
}

.footer__links a:hover {
  color: var(--text-primary);
}

.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 24px;
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.footer__tech {
  color: var(--text-muted);
}

@media (max-width: 820px) {
  .footer__top {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
