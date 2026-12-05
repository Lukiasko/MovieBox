<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: 'Hľadať film podľa názvu...',
  },
})

const emit = defineEmits(['update:modelValue'])

function onInput(event) {
  emit('update:modelValue', event.target.value)
}

function clearSearch() {
  emit('update:modelValue', '')
}
</script>

<template>
  <div class="search-bar">
    <svg
      class="search-bar__icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>

    <input
      type="text"
      class="search-bar__input"
      :value="modelValue"
      :placeholder="placeholder"
      aria-label="Vyhľadať film podľa názvu"
      @input="onInput"
    />

    <button
      v-if="modelValue"
      type="button"
      class="search-bar__clear"
      aria-label="Vymazať vyhľadávanie"
      @click="clearSearch"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 6L18 18M18 6L6 18"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 440px;
}

.search-bar__icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-bar__input {
  width: 100%;
  height: 46px;
  padding: 0 42px 0 42px;
  border-radius: var(--radius-md);
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font: inherit;
  font-size: 0.9375rem;
  transition:
    border-color 0.2s var(--ease-out),
    background-color 0.2s var(--ease-out);
}

.search-bar__input::placeholder {
  color: var(--text-muted);
}

.search-bar__input:focus {
  outline: none;
  border-color: var(--border-strong);
  background-color: var(--bg-elevated);
}

.search-bar__clear {
  position: absolute;
  right: 8px;
  width: 30px;
  height: 30px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  transition:
    background-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}

.search-bar__clear:hover {
  background-color: rgba(255, 255, 255, 0.08);
  color: var(--text-primary);
}
</style>
