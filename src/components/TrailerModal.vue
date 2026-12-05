<script setup>
import { computed, onMounted, onUnmounted, watch } from 'vue'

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

function handleKeydown(event) {
  if (event.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

watch(
  () => props.isOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="isOpen && embedUrl"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="`Trailer — ${title}`"
        @click.self="emit('close')"
      >
        <div class="modal-dialog">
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

          <div class="modal-video">
            <iframe
              :src="embedUrl"
              :title="`Trailer filmu ${title}`"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background-color: rgba(5, 5, 8, 0.86);
  backdrop-filter: blur(8px);
}

.modal-dialog {
  width: 100%;
  max-width: 920px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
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

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s var(--ease-out);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .modal-backdrop {
    padding: 12px;
  }

  .modal-header {
    padding: 12px 14px;
  }
}
</style>
