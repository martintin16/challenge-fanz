<template>
  <Transition name="loader-fade">
    <div
      v-if="visible"
      class="loader-overlay"
      role="status"
      aria-live="polite"
      :aria-busy="!error"
    >
      <div class="loader-box">
        <template v-if="!error">
          <div class="loader-spinner" aria-hidden="true"></div>
          <p class="loader-text">{{ text }}</p>
        </template>
        <template v-else>
          <p class="loader-error">{{ error }}</p>
          <Button label="Reintentar" type="tertiary" @click="emit('retry')" />
        </template>
      </div>
    </div>
  </Transition>
</template>
<script setup lang="ts">
import type { PageLoaderProps } from "../components";
import Button from "./Button.vue";
withDefaults(defineProps<PageLoaderProps>(), {
  text: "Cargando...",
  error: "",
});
const emit = defineEmits<{ retry: [] }>();
</script>
<style scoped>
.loader-overlay {
  @apply fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 backdrop-blur-sm;
}
.loader-box {
  @apply flex flex-col items-center gap-3 px-6 text-center;
}
.loader-spinner {
  @apply w-8 h-8 rounded-full border-2 border-gray-700 border-t-purple-500 animate-spin;
}
.loader-text {
  @apply text-sm text-gray-400;
}
.loader-error {
  @apply text-sm text-gray-300 max-w-xs;
}
.loader-fade-leave-active {
  transition: opacity 0.25s ease;
}
.loader-fade-leave-to {
  opacity: 0;
}
</style>
