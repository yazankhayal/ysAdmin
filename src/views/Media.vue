<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { mediaState, addMedia, deleteMedia } from '../data/media'

const search = ref('')
const typeFilter = ref('all')
const selected = ref(null)
const showUploader = ref(false)

const filtered = computed(() => {
  let list = mediaState.list
  if (typeFilter.value !== 'all') list = list.filter(m => m.type === typeFilter.value)
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(m => m.name.toLowerCase().includes(q))
  return list
})

function simulateUpload() {
  const names = ['new-upload-photo.jpg', 'diagram-export.png', 'notes-scan.pdf']
  const name = names[Math.floor(Math.random() * names.length)]
  addMedia({ name, type: name.endsWith('.pdf') ? 'document' : 'image', size: `${(Math.random() * 2 + 0.1).toFixed(1)} MB`, date: new Date().toISOString().slice(0, 10), color: '#2271b1' })
  showUploader.value = false
}

function removeSelected() {
  if (!selected.value) return
  if (confirm(`Delete "${selected.value.name}" permanently?`)) {
    deleteMedia([selected.value.id])
    selected.value = null
  }
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-1 flex-wrap gap-2">
      <h1 class="text-2xl font-normal">
        Media Library
        <button class="align-middle ml-2 bg-white border border-ys-border text-ys-blue text-xs px-3 py-1.5 rounded-sm hover:border-ys-blue" @click="showUploader = !showUploader">Add New</button>
      </h1>
    </div>

    <!-- Uploader -->
    <div v-if="showUploader" class="mt-3 mb-4 border-2 border-dashed border-ys-input bg-white rounded-sm p-8 text-center max-w-xl">
      <p class="text-ys-muted mb-3">Drop files to upload, or</p>
      <button class="border border-ys-border bg-white px-4 py-2 rounded-sm text-sm hover:border-ys-blue" @click="simulateUpload">Select Files</button>
      <p class="text-ys-faint text-xs mt-3">Demo only &mdash; adds a placeholder file to the library.</p>
    </div>

    <div class="flex items-center justify-between mb-3 mt-3 flex-wrap gap-2">
      <div class="flex items-center gap-2 text-sm">
        <select v-model="typeFilter" class="border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
          <option value="all">All media items</option>
          <option value="image">Images</option>
          <option value="document">Documents</option>
        </select>
      </div>
      <input v-model="search" type="text" placeholder="Search media..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      <button
        v-for="item in filtered"
        :key="item.id"
        class="bg-white border rounded-sm overflow-hidden text-left hover:shadow-md transition-shadow"
        :class="selected?.id === item.id ? 'border-ys-blue ring-1 ring-ys-blue' : 'border-ys-border'"
        @click="selected = item"
      >
        <div class="aspect-square flex items-center justify-center" :style="{ background: item.color + '1a' }">
          <svg v-if="item.type === 'image'" viewBox="0 0 24 24" fill="none" class="w-8 h-8" :style="{ color: item.color }">
            <rect x="3" y="4" width="18" height="16" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
            <circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" stroke-width="1.4"/>
            <path d="M5 17l5-5 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" class="w-8 h-8" :style="{ color: item.color }">
            <path d="M7 3h7l4 4v14H7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M14 3v4h4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
          </svg>
        </div>
        <p class="text-xs px-2 py-1.5 truncate">{{ item.name }}</p>
      </button>
      <p v-if="!filtered.length" class="col-span-full text-center text-ys-faint py-8">No media found.</p>
    </div>

    <!-- Details drawer -->
    <div v-if="selected" class="fixed top-8 right-0 bottom-0 w-full sm:w-80 bg-white border-l border-ys-border shadow-xl z-40 overflow-y-auto">
      <div class="flex items-center justify-between px-4 py-3 border-b border-ys-border">
        <h2 class="text-sm font-semibold">Attachment Details</h2>
        <button class="text-ys-faint hover:text-ys-red text-lg leading-none" @click="selected = null">&#10005;</button>
      </div>
      <div class="p-4">
        <div class="aspect-square flex items-center justify-center rounded-sm mb-4" :style="{ background: selected.color + '1a' }">
          <svg v-if="selected.type === 'image'" viewBox="0 0 24 24" fill="none" class="w-14 h-14" :style="{ color: selected.color }">
            <rect x="3" y="4" width="18" height="16" rx="1.5" stroke="currentColor" stroke-width="1.4"/>
            <circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" stroke-width="1.2"/>
            <path d="M5 17l5-5 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" class="w-14 h-14" :style="{ color: selected.color }">
            <path d="M7 3h7l4 4v14H7z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M14 3v4h4" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
          </svg>
        </div>
        <p class="font-medium text-sm mb-1 break-all">{{ selected.name }}</p>
        <p class="text-ys-faint text-xs mb-3">Uploaded {{ selected.date }}</p>
        <table class="w-full text-xs text-ys-muted mb-4">
          <tr class="border-t border-ys-border"><td class="py-1.5 font-semibold">Type</td><td class="py-1.5 text-right capitalize">{{ selected.type }}</td></tr>
          <tr class="border-t border-ys-border"><td class="py-1.5 font-semibold">File size</td><td class="py-1.5 text-right">{{ selected.size }}</td></tr>
        </table>
        <button class="text-ys-red text-xs hover:underline" @click="removeSelected">Delete Permanently</button>
      </div>
    </div>
  </AdminLayout>
</template>
