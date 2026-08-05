<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { tagsState, addTag, updateTag, deleteTags } from '../data/tags'

const search = ref('')
const selected = ref([])
const toast = ref('')
const editingId = ref(null)

const emptyForm = () => ({ name: '', slug: '', description: '' })
const form = ref(emptyForm())
const errors = ref({ name: '' })

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return tagsState.list
  return tagsState.list.filter(t => t.name.toLowerCase().includes(q) || t.slug.toLowerCase().includes(q))
})

const allSelected = computed(() => filtered.value.length > 0 && filtered.value.every(t => selected.value.includes(t.id)))
function toggleSelectAll() {
  if (allSelected.value) selected.value = selected.value.filter(id => !filtered.value.some(t => t.id === id))
  else selected.value = [...new Set([...selected.value, ...filtered.value.map(t => t.id)])]
}
function toggleRow(id) {
  const idx = selected.value.indexOf(id)
  if (idx === -1) selected.value.push(id)
  else selected.value.splice(idx, 1)
}
function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2500) }

function startEdit(tag) {
  editingId.value = tag.id
  form.value = { name: tag.name, slug: tag.slug, description: tag.description }
  errors.value.name = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function cancelEdit() {
  editingId.value = null
  form.value = emptyForm()
  errors.value.name = ''
}
function handleSubmit() {
  errors.value.name = form.value.name.trim() ? '' : 'Name is required.'
  if (errors.value.name) return

  if (editingId.value) {
    updateTag(editingId.value, {
      name: form.value.name.trim(),
      slug: form.value.slug.trim() || form.value.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: form.value.description,
    })
    showToast('Tag updated.')
    cancelEdit()
  } else {
    addTag({
      name: form.value.name.trim(),
      slug: form.value.slug.trim(),
      description: form.value.description,
    })
    showToast('Tag added.')
    form.value = emptyForm()
  }
}
function removeOne(tag) {
  if (confirm(`Delete tag "${tag.name}"?`)) {
    deleteTags([tag.id])
    selected.value = selected.value.filter(id => id !== tag.id)
    if (editingId.value === tag.id) cancelEdit()
    showToast('Tag deleted.')
  }
}
function removeSelected() {
  if (!selected.value.length) return
  if (confirm(`Delete ${selected.value.length} tag(s)?`)) {
    deleteTags(selected.value)
    selected.value = []
    showToast('Tags deleted.')
  }
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-4">Tags</h1>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 items-start">

      <!-- Add / Edit form -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">{{ editingId ? 'Edit Tag' : 'Add New Tag' }}</h2>
        <form class="p-4 space-y-4 text-sm" @submit.prevent="handleSubmit">
          <div>
            <label class="block font-semibold mb-1">Name</label>
            <input v-model="form.name" type="text" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
            <p v-if="errors.name" class="text-ys-red text-xs mt-1">{{ errors.name }}</p>
          </div>
          <div>
            <label class="block font-semibold mb-1">Slug</label>
            <input v-model="form.slug" type="text" placeholder="auto-generated from name" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
            <p class="text-ys-faint text-xs mt-1">The "slug" is the URL-friendly version of the name.</p>
          </div>
          <div>
            <label class="block font-semibold mb-1">Description</label>
            <textarea v-model="form.description" rows="3" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none"></textarea>
          </div>
          <div class="flex items-center gap-2 pt-1">
            <button type="submit" class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-1.5 rounded-sm">
              {{ editingId ? 'Update Tag' : 'Add New Tag' }}
            </button>
            <button v-if="editingId" type="button" class="text-ys-blue text-sm hover:underline" @click="cancelEdit">Cancel</button>
          </div>
        </form>
      </div>

      <!-- List -->
      <div class="min-w-0">
        <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
          <button
            class="text-sm border border-ys-border bg-white px-3 py-1.5 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-ys-red hover:text-ys-red"
            :disabled="!selected.length" @click="removeSelected"
          >Delete Selected ({{ selected.length }})</button>
          <input v-model="search" type="text" placeholder="Search tags..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
        </div>

        <div class="bg-white border border-ys-border rounded-sm overflow-x-auto shadow-[0_1px_1px_rgba(0,0,0,.04)]">
          <table class="w-full min-w-[520px] text-sm">
            <thead>
              <tr class="border-b border-ys-border bg-[#f6f7f7] text-left">
                <th class="w-10 px-3 py-2"><input type="checkbox" :checked="allSelected" @change="toggleSelectAll"></th>
                <th class="px-3 py-2 font-semibold">Name</th>
                <th class="px-3 py-2 font-semibold hidden md:table-cell">Description</th>
                <th class="px-3 py-2 font-semibold hidden sm:table-cell">Slug</th>
                <th class="px-3 py-2 font-semibold w-16">Count</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tag in filtered" :key="tag.id" class="border-b border-ys-border last:border-0 hover:bg-[#f6f7f7] group">
                <td class="px-3 py-2 align-top"><input type="checkbox" :checked="selected.includes(tag.id)" @change="toggleRow(tag.id)"></td>
                <td class="px-3 py-2 align-top">
                  <button class="text-ys-blue hover:underline font-medium block text-left" @click="startEdit(tag)">{{ tag.name }}</button>
                  <div class="text-xs text-ys-faint opacity-0 group-hover:opacity-100 transition-opacity space-x-2 mt-1">
                    <button class="text-ys-blue hover:underline" @click="startEdit(tag)">Edit</button>
                    <span>|</span>
                    <button class="text-ys-red hover:underline" @click="removeOne(tag)">Delete</button>
                  </div>
                </td>
                <td class="px-3 py-2 align-top hidden md:table-cell text-ys-muted">{{ tag.description || '—' }}</td>
                <td class="px-3 py-2 align-top hidden sm:table-cell text-ys-muted">{{ tag.slug }}</td>
                <td class="px-3 py-2 align-top"><span class="text-ys-blue">{{ tag.count }}</span></td>
              </tr>
              <tr v-if="!filtered.length"><td colspan="5" class="px-3 py-8 text-center text-ys-faint">No tags found.</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-ys-muted text-sm mt-3">{{ filtered.length }} item{{ filtered.length === 1 ? '' : 's' }}</p>
      </div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
