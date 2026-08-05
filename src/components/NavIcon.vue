<script setup>
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <svg v-if="name === 'dashboard'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><path d="M3 10.5 10 4l7 6.5M5 9v7h4v-4h2v4h4V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <svg v-else-if="name === 'posts'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><path d="M5 3h10v14H5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.5 7h5M7.5 10h5M7.5 13h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
  <svg v-else-if="name === 'media'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><rect x="3" y="4" width="14" height="12" rx="1" stroke="currentColor" stroke-width="1.5"/><circle cx="7.2" cy="8" r="1.2" stroke="currentColor" stroke-width="1.3"/><path d="M4 14l4-4 3 3 2.5-2.5L16 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <svg v-else-if="name === 'pages'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><path d="M6 2.5h6l3 3V17a.5.5 0 0 1-.5.5h-9A.5.5 0 0 1 5 17V3a.5.5 0 0 1 .5-.5H6Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 2.5V6h3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
  <svg v-else-if="name === 'comments'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><path d="M3 4.5h14v9H8l-3 3v-3H3v-9Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
  <svg v-else-if="name === 'appearance'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="8" r="1" fill="currentColor"/><circle cx="12" cy="8" r="1" fill="currentColor"/><circle cx="13" cy="11.5" r="1" fill="currentColor"/><circle cx="8.5" cy="12.5" r="1" fill="currentColor"/></svg>
  <svg v-else-if="name === 'plugins'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><path d="M7 3v2.5M13 3v2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M4.5 5.5h11v3a5.5 5.5 0 0 1-11 0v-3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 14v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
  <svg v-else-if="name === 'users'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><circle cx="10" cy="7" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M4 17c0-3 2.7-5 6-5s6 2 6 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
  <svg v-else-if="name === 'tools'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><path d="M12.5 3.5a3 3 0 0 0-3.9 3.9L4 12l1.5 1.5 4.6-4.6a3 3 0 0 0 3.9-3.9l-1.5 1.5L11 5l1.5-1.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
  <svg v-else-if="name === 'settings'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><circle cx="10" cy="10" r="2.3" stroke="currentColor" stroke-width="1.5"/><path d="M10 3.5v1.6M10 14.9v1.6M16.5 10h-1.6M5.1 10H3.5M14.6 5.4l-1.1 1.1M6.5 13.5l-1.1 1.1M14.6 14.6l-1.1-1.1M6.5 6.5 5.4 5.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
  <svg v-else-if="name === 'profile'" viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><circle cx="10" cy="6.5" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 16.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
  <svg v-else viewBox="0 0 20 20" fill="none" class="w-[18px] h-[18px]"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/></svg>
</template>
