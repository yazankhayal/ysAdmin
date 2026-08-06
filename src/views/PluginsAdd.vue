<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { pluginCatalog, installPlugin, isInstalledPlugin } from '../data/plugins'

const search = ref('')
const toast = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return pluginCatalog
  return pluginCatalog.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
})

function handleInstall(plugin) {
  installPlugin(plugin, true)
  toast.value = `"${plugin.name}" installed and activated.`
  setTimeout(() => { toast.value = '' }, 3000)
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center gap-3 mb-1 flex-wrap">
      <h1 class="text-2xl font-normal">Add New Plugin</h1>
      <router-link to="/plugins" class="text-sm text-ys-blue hover:underline mt-1">&larr; Back to Plugins</router-link>
    </div>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="flex items-center justify-between mb-4 mt-3 flex-wrap gap-2">
      <button class="border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue">Upload Plugin</button>
      <input v-model="search" type="text" placeholder="Search plugins..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="plugin in filtered"
        :key="plugin.name"
        class="bg-white border border-ys-border rounded-sm p-4 shadow-[0_1px_1px_rgba(0,0,0,.04)] flex flex-col"
      >
        <h3 class="font-semibold text-sm mb-1">{{ plugin.name }}</h3>
        <p class="text-ys-faint text-xs mb-2">By {{ plugin.author }} &middot; v{{ plugin.version }}</p>
        <p class="text-ys-muted text-xs mb-3 flex-1">{{ plugin.description }}</p>
        <button
          v-if="!isInstalledPlugin(plugin.name)"
          class="w-full border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue hover:text-ys-blue"
          @click="handleInstall(plugin)"
        >Install Now</button>
        <button v-else class="w-full border border-ys-border bg-[#f6f7f7] text-sm px-3 py-1.5 rounded-sm text-ys-muted" disabled>Installed</button>
      </div>
      <div v-if="!filtered.length" class="col-span-full text-center text-ys-faint py-8">No plugins found.</div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
