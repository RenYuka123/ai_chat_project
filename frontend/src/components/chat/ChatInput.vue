<template>
  <div class="chat-input">
    <textarea
      v-model="inputValue"
      class="chat-input__textarea"
      :disabled="disabled"
      placeholder="請輸入訊息，例如：幫我分析 0050"
      rows="3"
      @keydown.enter.exact.prevent="handleSubmit"
    />

    <div class="chat-input__actions">
      <button
        class="chat-input__button"
        :disabled="isDisabled"
        @click="handleSubmit"
      >
        送出
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  disabled?: boolean
}>()

const emit = defineEmits<{
  submit: [value: string]
}>()

const inputValue = ref('')

const isDisabled = computed(() => {
  return props.disabled || inputValue.value.trim().length === 0
})

const handleSubmit = () => {
  const value = inputValue.value.trim()

  if (!value || props.disabled) return

  emit('submit', value)
  inputValue.value = ''
}
</script>

<style scoped>
.chat-input {
  border-top: 1px solid #e5e7eb;
  padding: 16px;
  box-sizing: border-box;
  background: #fff;
}

.chat-input__textarea {
  width: 100%;
  resize: none;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.5;
}

.chat-input__actions {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
}

.chat-input__button {
  min-width: 88px;
  height: 40px;
  border: none;
  border-radius: 10px;
  background: #111827;
  color: #fff;
  cursor: pointer;
  padding: 0 16px;
}

.chat-input__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>