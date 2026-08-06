<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { pluginsState, togglePlugin } from '../data/plugins'

const search = ref('')
const statusFilter = ref('All')
const toast = ref('')

const statuses = ['All', 'Active', 'Inactive']

const counts = computed(() => ({
  All: pluginsState.list.length,
  Active: pluginsState.list.filter(p => p.active).length,
  Inactive: pluginsState.list.filter(p => !p.active).length,
}))

const filtered = computed(() => {
  let list = pluginsState.list
  if (statusFilter.value === 'Active') list = list.filter(p => p.active)
  if (statusFilter.value === 'Inactive') list = list.filter(p => !p.active)
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  return list
})

function toggle(plugin) {
  togglePlugin(plugin.id)
  toast.value = plugin.active ? `"${plugin.name}" deactivated.` : `"${plugin.name}" activated.`
  setTimeout(() => { toast.value = '' }, 2500)
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-1 flex-wrap gap-2">
      <h1 class="text-2xl font-normal">
        Plugins
        <router-link to="/plugins/add" class="align-middle ml-2 bg-white border border-ys-border text-ys-blue text-xs px-3 py-1.5 rounded-sm hover:border-ys-blue">
          Add New
        </router-link>
      </h1>
    </div>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="flex items-center gap-3 text-sm mb-3 mt-3 flex-wrap">
      <template v-for="(s, i) in statuses" :key="s">
        <button
          class="hover:text-ys-bluehover"
          :class="statusFilter === s ? 'text-ys-text font-semibold' : 'text-ys-blue'"
          @click="statusFilter = s"
        >{{ s }} <span class="text-ys-faint">({{ counts[s] }})</span></button>
        <span v-if="i < statuses.length - 1" class="text-ys-border">|</span>
      </template>
    </div>

    <div class="flex items-center justify-end mb-3">
      <input v-model="search" type="text" placeholder="Search plugins..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
    </div>

    <div class="bg-white border border-ys-border rounded-sm overflow-x-auto shadow-[0_1px_1px_rgba(0,0,0,.04)]">
      <table class="w-full min-w-[640px] text-sm">
        <thead>
          <tr class="border-b border-ys-border bg-[#f6f7f7] text-left">
            <th class="px-3 py-2 font-semibold">Plugin</th>
            <th class="px-3 py-2 font-semibold hidden sm:table-cell">Author</th>
            <th class="px-3 py-2 font-semibold hidden md:table-cell">Version</th>
            <th class="px-3 py-2 font-semibold w-28">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="plugin in filtered"
            :key="plugin.id"
            class="border-b border-ys-border last:border-0 hover:bg-[#f6f7f7]"
            :class="{ 'bg-[#f0f6fc]': plugin.active }"
          >
            <td class="px-3 py-3 align-top">
              <p class="font-semibold">{{ plugin.name }}</p>
              <p class="text-ys-muted text-xs mt-0.5 max-w-md">{{ plugin.description }}</p>
              <div class="text-xs space-x-2 mt-1.5">
                <button
                  class="hover:underline"
                  :class="plugin.active ? 'text-ys-red' : 'text-ys-blue'"
                  @click="toggle(plugin)"
                >{{ plugin.active ? 'Deactivate' : 'Activate' }}</button>
                <template v-if="!plugin.active">
                  <span>|</span>
                  <button class="text-ys-red hover:underline">Delete</button>
                </template>
              </div>
            </td>
            <td class="px-3 py-3 align-top hidden sm:table-cell text-ys-muted">{{ plugin.author }}</td>
            <td class="px-3 py-3 align-top hidden md:table-cell text-ys-muted">{{ plugin.version }}</td>
            <td class="px-3 py-3 align-top">
              <span
                class="text-xs px-2 py-1 rounded-full font-medium"
                :class="plugin.active ? 'bg-[#00a32a]/10 text-[#00a32a]' : 'bg-[#787c82]/10 text-[#50575e]'"
              >{{ plugin.active ? 'Active' : 'Inactive' }}</span>
            </td>
          </tr>
          <tr v-if="!filtered.length"><td colspan="4" class="px-3 py-8 text-center text-ys-faint">No plugins found.</td></tr>
        </tbody>
      </table>
    </div>
    <p class="text-ys-muted text-sm mt-3">{{ filtered.length }} item{{ filtered.length === 1 ? '' : 's' }}</p>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
