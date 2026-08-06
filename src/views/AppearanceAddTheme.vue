<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import { themeCatalog, installTheme, isInstalled } from '../data/themes'

const router = useRouter()
const search = ref('')
const toast = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return themeCatalog
  return themeCatalog.filter(t => t.name.toLowerCase().includes(q) || t.author.toLowerCase().includes(q))
})

function handleInstall(theme) {
  installTheme(theme)
  toast.value = `"${theme.name}" installed. Find it on the Themes screen to activate it.`
  setTimeout(() => { toast.value = '' }, 3000)
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center gap-3 mb-1 flex-wrap">
      <h1 class="text-2xl font-normal">Add New Theme</h1>
      <router-link to="/appearance" class="text-sm text-ys-blue hover:underline mt-1">&larr; Back to Themes</router-link>
    </div>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="flex items-center justify-between mb-4 mt-3 flex-wrap gap-2">
      <button class="border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue">Upload Theme</button>
      <input v-model="search" type="text" placeholder="Search themes..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="theme in filtered"
        :key="theme.name"
        class="bg-white border border-ys-border rounded-sm overflow-hidden shadow-[0_1px_1px_rgba(0,0,0,.04)]"
      >
        <div class="h-40 flex items-center justify-center" :style="{ background: theme.color + '22' }">
          <div class="w-16 h-16 rounded-sm" :style="{ background: theme.color }"></div>
        </div>
        <div class="p-4">
          <h3 class="font-semibold text-sm mb-1">{{ theme.name }}</h3>
          <p class="text-ys-faint text-xs mb-1">By {{ theme.author }}</p>
          <p class="text-ys-muted text-xs mb-3">{{ theme.description }}</p>
          <button
            v-if="!isInstalled(theme.name)"
            class="w-full border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue hover:text-ys-blue"
            @click="handleInstall(theme)"
          >Install</button>
          <button v-else class="w-full border border-ys-border bg-[#f6f7f7] text-sm px-3 py-1.5 rounded-sm text-ys-muted" disabled>Installed</button>
        </div>
      </div>
      <div v-if="!filtered.length" class="col-span-full text-center text-ys-faint py-8">No themes found.</div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
