<script setup>
defineProps({
  size: { type: Number, default: 32 },
  letters: { type: String, default: 'YS' },
})
</script>

<template>
  <div
    class="rounded-full flex items-center justify-center font-bold text-white shrink-0 select-none"
    :style="{
      width: size + 'px',
      height: size + 'px',
      fontSize: Math.round(size * 0.38) + 'px',
      background: 'linear-gradient(135deg, var(--ys-blue), var(--ys-bluelight))',
      letterSpacing: '-0.02em',
    }"
  >
    {{ letters }}
  </div>
</template>
