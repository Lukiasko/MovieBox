<script setup>
import { computed } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  trailerUrl: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: 'Trailer',
  },
})

const emit = defineEmits(['close'])

const embedUrl = computed(() => {
  if (!props.trailerUrl) return ''
  const separator = props.trailerUrl.includes('?') ? '&' : '?'
  return `${props.trailerUrl}${separator}autoplay=1`
})

function handleDialogUpdate(value) {
  if (!value) {
    emit('close')
  }
}
</script>

<template>
  <v-dialog
    :model-value="isOpen && Boolean(embedUrl)"
    max-width="920"
    @update:model-value="handleDialogUpdate"
  >
    <v-card class="modal-card" rounded="lg">
      <div class="modal-header">
        <h2 class="modal-title">{{ title }} — Trailer</h2>
        <button
          type="button"
          class="modal-close"
          aria-label="Zavrieť trailer"
          @click="emit('close')"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <div v-if="isOpen && embedUrl" class="modal-video">
        <iframe
          :src="embedUrl"
          :title="`Trailer filmu ${title}`"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.modal-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-strong);
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-subtle);
}

.modal-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.modal-close {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  transition:
    background-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}

.modal-close:hover {
  background-color: rgba(255, 255, 255, 0.08);
  color: var(--text-primary);
}

.modal-video {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: #000000;
}

.modal-video iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

@media (max-width: 640px) {
  .modal-header {
    padding: 12px 14px;
  }
}
</style>
