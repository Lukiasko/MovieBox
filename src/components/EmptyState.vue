<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  buttonText: {
    type: String,
    default: 'Prejsť na filmy',
  },
  buttonTo: {
    type: String,
    default: '/filmy',
  },
})
</script>

<template>
  <div class="empty-state">
    <div class="empty-state__icon" aria-hidden="true">
      <slot name="icon">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="2.5"
            stroke="currentColor"
            stroke-width="1.8"
          />
          <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="currentColor" />
        </svg>
      </slot>
    </div>

    <h2 class="empty-state__title">{{ title }}</h2>
    <p class="empty-state__description">{{ description }}</p>

    <RouterLink :to="buttonTo" class="btn btn-primary">{{ buttonText }}</RouterLink>
  </div>
</template>

<style scoped>
.empty-state {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 56px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.empty-state__icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.empty-state__title {
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.empty-state__description {
  max-width: 44ch;
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 8px;
}
</style>
