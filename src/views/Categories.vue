<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { categoriesState, addCategory, updateCategory, deleteCategories } from '../data/categories'

const search = ref('')
const selected = ref([])
const toast = ref('')
const editingId = ref(null)

const emptyForm = () => ({ name: '', slug: '', parent: '', description: '' })
const form = ref(emptyForm())
const errors = ref({ name: '' })

const topLevelCategories = computed(() =>
  categoriesState.list.filter(c => !editingId.value || c.id !== editingId.value)
)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return categoriesState.list
  return categoriesState.list.filter(c => c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q))
})

const allSelected = computed(() => filtered.value.length > 0 && filtered.value.every(c => selected.value.includes(c.id)))
function toggleSelectAll() {
  if (allSelected.value) selected.value = selected.value.filter(id => !filtered.value.some(c => c.id === id))
  else selected.value = [...new Set([...selected.value, ...filtered.value.map(c => c.id)])]
}
function toggleRow(id) {
  const idx = selected.value.indexOf(id)
  if (idx === -1) selected.value.push(id)
  else selected.value.splice(idx, 1)
}
function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2500) }

function startEdit(cat) {
  editingId.value = cat.id
  form.value = { name: cat.name, slug: cat.slug, parent: cat.parent, description: cat.description }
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
    updateCategory(editingId.value, {
      name: form.value.name.trim(),
      slug: form.value.slug.trim() || form.value.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      parent: form.value.parent,
      description: form.value.description,
    })
    showToast('Category updated.')
    cancelEdit()
  } else {
    addCategory({
      name: form.value.name.trim(),
      slug: form.value.slug.trim(),
      parent: form.value.parent,
      description: form.value.description,
    })
    showToast('Category added.')
    form.value = emptyForm()
  }
}
function removeOne(cat) {
  if (confirm(`Delete category "${cat.name}"?`)) {
    deleteCategories([cat.id])
    selected.value = selected.value.filter(id => id !== cat.id)
    if (editingId.value === cat.id) cancelEdit()
    showToast('Category deleted.')
  }
}
function removeSelected() {
  if (!selected.value.length) return
  if (confirm(`Delete ${selected.value.length} categor${selected.value.length === 1 ? 'y' : 'ies'}?`)) {
    deleteCategories(selected.value)
    selected.value = []
    showToast('Categories deleted.')
  }
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-4">Categories</h1>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 items-start">

      <!-- Add / Edit form -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">{{ editingId ? 'Edit Category' : 'Add New Category' }}</h2>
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
            <label class="block font-semibold mb-1">Parent Category</label>
            <select v-model="form.parent" class="w-full border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
              <option value="">None</option>
              <option v-for="cat in topLevelCategories" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
            </select>
            <p class="text-ys-faint text-xs mt-1">Categories can have a hierarchy.</p>
          </div>
          <div>
            <label class="block font-semibold mb-1">Description</label>
            <textarea v-model="form.description" rows="3" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none"></textarea>
          </div>
          <div class="flex items-center gap-2 pt-1">
            <button type="submit" class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-1.5 rounded-sm">
              {{ editingId ? 'Update Category' : 'Add New Category' }}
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
          <input v-model="search" type="text" placeholder="Search categories..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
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
              <tr v-for="cat in filtered" :key="cat.id" class="border-b border-ys-border last:border-0 hover:bg-[#f6f7f7] group">
                <td class="px-3 py-2 align-top"><input type="checkbox" :checked="selected.includes(cat.id)" @change="toggleRow(cat.id)"></td>
                <td class="px-3 py-2 align-top">
                  <button class="text-ys-blue hover:underline font-medium block text-left" @click="startEdit(cat)">
                    <template v-if="cat.parent">&mdash; </template>{{ cat.name }}
                  </button>
                  <div class="text-xs text-ys-faint opacity-0 group-hover:opacity-100 transition-opacity space-x-2 mt-1">
                    <button class="text-ys-blue hover:underline" @click="startEdit(cat)">Edit</button>
                    <span>|</span>
                    <button class="text-ys-red hover:underline" @click="removeOne(cat)">Delete</button>
                  </div>
                </td>
                <td class="px-3 py-2 align-top hidden md:table-cell text-ys-muted">{{ cat.description || '—' }}</td>
                <td class="px-3 py-2 align-top hidden sm:table-cell text-ys-muted">{{ cat.slug }}</td>
                <td class="px-3 py-2 align-top"><span class="text-ys-blue">{{ cat.count }}</span></td>
              </tr>
              <tr v-if="!filtered.length"><td colspan="5" class="px-3 py-8 text-center text-ys-faint">No categories found.</td></tr>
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
