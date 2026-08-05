<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { pagesState, deletePages, trashPages } from '../data/pages'
import AdminLayout from '../layouts/AdminLayout.vue'

const route = useRoute()
const router = useRouter()

const search = ref('')
const selected = ref([])
const toast = ref('')

onMounted(() => {
  if (route.query.success) {
    const messages = { added: 'Page added.', updated: 'Page updated.', trashed: 'Page moved to Trash.' }
    showToast(messages[route.query.success] || 'Saved.')
    router.replace({ path: '/pages' })
  }
})

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return pagesState.list
  return pagesState.list.filter(p => p.title.toLowerCase().includes(q))
})

const allSelected = computed(() => filtered.value.length > 0 && filtered.value.every(p => selected.value.includes(p.id)))
function toggleSelectAll() {
  if (allSelected.value) selected.value = selected.value.filter(id => !filtered.value.some(p => p.id === id))
  else selected.value = [...new Set([...selected.value, ...filtered.value.map(p => p.id)])]
}
function toggleRow(id) {
  const idx = selected.value.indexOf(id)
  if (idx === -1) selected.value.push(id)
  else selected.value.splice(idx, 1)
}
function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2500) }

function removeOne(page) {
  if (confirm(`Delete page "${page.title}" permanently? This cannot be undone.`)) {
    deletePages([page.id])
    selected.value = selected.value.filter(id => id !== page.id)
    showToast('Page deleted.')
  }
}
function removeSelected() {
  if (!selected.value.length) return
  if (confirm(`Delete ${selected.value.length} page(s) permanently? This cannot be undone.`)) {
    deletePages(selected.value)
    selected.value = []
    showToast('Pages deleted.')
  }
}

const statusBadge = { Published: 'bg-[#00a32a]/10 text-[#00a32a]', Draft: 'bg-[#787c82]/10 text-[#50575e]', Trash: 'bg-[#787c82]/10 text-[#50575e]' }
</script>

<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-1 flex-wrap gap-2">
      <h1 class="text-2xl font-normal">
        Pages
        <router-link to="/pages/add" class="align-middle ml-2 bg-white border border-ys-border text-ys-blue text-xs px-3 py-1.5 rounded-sm hover:border-ys-blue">Add New</router-link>
      </h1>
    </div>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="flex items-center justify-between mb-3 mt-3 flex-wrap gap-2">
      <button
        class="text-sm border border-ys-border bg-white px-3 py-1.5 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-ys-red hover:text-ys-red"
        :disabled="!selected.length" @click="removeSelected"
      >Delete Selected ({{ selected.length }})</button>
      <input v-model="search" type="text" placeholder="Search pages..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
    </div>

    <div class="bg-white border border-ys-border rounded-sm overflow-x-auto shadow-[0_1px_1px_rgba(0,0,0,.04)]">
      <table class="w-full min-w-[640px] text-sm">
        <thead>
          <tr class="border-b border-ys-border bg-[#f6f7f7] text-left">
            <th class="w-10 px-3 py-2"><input type="checkbox" :checked="allSelected" @change="toggleSelectAll"></th>
            <th class="px-3 py-2 font-semibold">Title</th>
            <th class="px-3 py-2 font-semibold hidden sm:table-cell">Author</th>
            <th class="px-3 py-2 font-semibold hidden md:table-cell">Template</th>
            <th class="px-3 py-2 font-semibold">Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="page in filtered" :key="page.id" class="border-b border-ys-border last:border-0 hover:bg-[#f6f7f7] group">
            <td class="px-3 py-2 align-top"><input type="checkbox" :checked="selected.includes(page.id)" @change="toggleRow(page.id)"></td>
            <td class="px-3 py-2 align-top">
              <router-link :to="`/pages/${page.id}/edit`" class="text-ys-blue hover:underline font-medium block">{{ page.title }}</router-link>
              <span class="text-xs px-1.5 py-0.5 rounded-full font-medium inline-block mt-1" :class="statusBadge[page.status]">{{ page.status }}</span>
              <div class="text-xs text-ys-faint opacity-0 group-hover:opacity-100 transition-opacity space-x-2 mt-1">
                <router-link :to="`/pages/${page.id}/edit`" class="text-ys-blue hover:underline">Edit</router-link>
                <span>|</span>
                <button class="text-ys-red hover:underline" @click="removeOne(page)">Delete</button>
              </div>
            </td>
            <td class="px-3 py-2 align-top hidden sm:table-cell text-ys-muted">{{ page.author }}</td>
            <td class="px-3 py-2 align-top hidden md:table-cell text-ys-muted">{{ page.template }}</td>
            <td class="px-3 py-2 align-top text-ys-muted">{{ page.date }}</td>
          </tr>
          <tr v-if="!filtered.length"><td colspan="5" class="px-3 py-8 text-center text-ys-faint">No pages found.</td></tr>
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
