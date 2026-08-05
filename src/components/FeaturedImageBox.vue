<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])

// No real backend/upload — simulate picking an image by choosing a
// placeholder swatch, same idea as the Media Library thumbnails.
const presets = ['#2271b1', '#00a32a', '#d63638', '#996800', '#8c39d6', '#787c82']

function pick(color) {
  emit('update:modelValue', color)
}
</script>

<template>
  <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
    <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Featured Image</h3>
    <div class="p-4">
      <div
        v-if="modelValue"
        class="h-32 rounded-sm flex items-center justify-center text-white text-2xl font-bold mb-3"
        :style="{ background: modelValue }"
      >
        🖼️
      </div>
      <p v-else class="text-ys-faint text-xs mb-3">No featured image set.</p>

      <div v-if="!modelValue">
        <p class="text-xs text-ys-faint mb-2">Pick a placeholder (demo only, no real upload):</p>
        <div class="flex gap-2 flex-wrap">
          <button
            v-for="c in presets"
            :key="c"
            type="button"
            class="w-8 h-8 rounded-sm border border-ys-border hover:ring-2 hover:ring-ys-blue"
            :style="{ background: c }"
            @click="pick(c)"
          ></button>
        </div>
      </div>
      <button
        v-else
        type="button"
        class="text-ys-red text-sm hover:underline"
        @click="emit('update:modelValue', '')"
      >
        Remove featured image
      </button>
    </div>
  </div>
</template>
