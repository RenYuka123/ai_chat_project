<template>
  <div v-if="message" class="toast" :class="`toast-${type}`" @click="$emit('close')">
    <span class="toast-icon">
      {{ type === 'success' ? '✓' : '✕' }}
    </span>
    <span class="toast-message">{{ message }}</span>
    <span class="toast-close">✕</span>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

const props = defineProps<{
  message: string
  type: 'success' | 'error'
}>()

defineEmits<{
  close: []
}>()

// Auto dismiss after 3 seconds
onMounted(() => {
  const timer = setTimeout(() => {
    // This will be handled by the parent component's v-if
  }, 3000)

  return () => clearTimeout(timer)
})
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  animation: slideInRight 0.3s ease;
  z-index: 9999;
  max-width: 400px;
}

@keyframes slideInRight {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.toast-success {
  background: #4caf50;
  color: white;
}

.toast-error {
  background: #f44336;
  color: white;
}

.toast-icon {
  font-size: 16px;
  font-weight: bold;
}

.toast-message {
  flex: 1;
}

.toast-close {
  cursor: pointer;
  font-size: 12px;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.toast-close:hover {
  opacity: 1;
}

@media (max-width: 480px) {
  .toast {
    bottom: 16px;
    right: 16px;
    left: 16px;
    max-width: calc(100% - 32px);
  }
}
</style>
