<script setup>
import { ref } from 'vue'
const draftTitle = ref('')
const draftContent = ref('')
</script>

<template>
  <div class="p-4 text-sm space-y-3">
    <input v-model="draftTitle" type="text" placeholder="Title" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
    <textarea v-model="draftContent" placeholder="What's on your mind?" rows="4" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none"></textarea>
    <button class="bg-ys-blue text-white text-sm px-3 py-1.5 rounded-sm hover:bg-ys-bluehover">Save Draft</button>
  </div>
</template>
