<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import {
  menusState, availablePages, availablePosts,
  addMenuItem, removeMenuItem, moveMenuItem, createMenu,
} from '../data/menus'

const toast = ref('')
const draggedId = ref(null)
const dragOverId = ref(null)
const customLabel = ref('')
const customUrl = ref('')
const checkedPages = ref([])
const checkedPosts = ref([])
const newMenuName = ref('')

const currentMenu = computed(() => menusState.menus[menusState.active])

function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2200) }

function addSelectedPages() {
  checkedPages.value.forEach(label => addMenuItem(menusState.active, label, 'Page'))
  if (checkedPages.value.length) showToast('Added to menu.')
  checkedPages.value = []
}
function addSelectedPosts() {
  checkedPosts.value.forEach(label => addMenuItem(menusState.active, label, 'Post'))
  if (checkedPosts.value.length) showToast('Added to menu.')
  checkedPosts.value = []
}
function addCustomLink() {
  if (!customLabel.value.trim()) return
  addMenuItem(menusState.active, customLabel.value.trim(), 'Custom Link')
  customLabel.value = ''
  customUrl.value = ''
  showToast('Added to menu.')
}

function handleRemove(id) {
  removeMenuItem(menusState.active, id)
}
function handleDragStart(id) {
  draggedId.value = id
}
function handleDragOver(id) {
  dragOverId.value = id
}
function handleDrop(id) {
  if (draggedId.value != null) moveMenuItem(menusState.active, draggedId.value, id)
  draggedId.value = null
  dragOverId.value = null
}
function handleDragEnd() {
  draggedId.value = null
  dragOverId.value = null
}

function handleSave() {
  showToast('Menu saved.')
}

function handleCreateMenu() {
  const name = newMenuName.value.trim()
  if (!name) return
  const key = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  createMenu(key, name)
  newMenuName.value = ''
  showToast('New menu created.')
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-4">Menus</h1>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="flex items-center gap-3 mb-4 flex-wrap text-sm">
      <label class="text-ys-muted">Select a menu to edit:</label>
      <select v-model="menusState.active" class="border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
        <option v-for="(menu, key) in menusState.menus" :key="key" :value="key">{{ menu.name }}</option>
      </select>

      <span class="text-ys-border">|</span>
      <input v-model="newMenuName" type="text" placeholder="New menu name" class="border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
      <button class="border border-ys-border bg-white px-3 py-1.5 rounded-sm hover:border-ys-blue" @click="handleCreateMenu">Create Menu</button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-5 items-start">
      <!-- Add items panel -->
      <div class="space-y-4">
        <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
          <h2 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Pages</h2>
          <div class="p-4 text-sm space-y-1.5 max-h-40 overflow-y-auto">
            <label v-for="p in availablePages" :key="p" class="flex items-center gap-2">
              <input type="checkbox" :value="p" v-model="checkedPages">
              {{ p }}
            </label>
          </div>
          <div class="px-4 pb-4">
            <button class="border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue" @click="addSelectedPages">Add to Menu</button>
          </div>
        </div>

        <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
          <h2 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Posts</h2>
          <div class="p-4 text-sm space-y-1.5 max-h-40 overflow-y-auto">
            <label v-for="p in availablePosts" :key="p" class="flex items-center gap-2">
              <input type="checkbox" :value="p" v-model="checkedPosts">
              {{ p }}
            </label>
          </div>
          <div class="px-4 pb-4">
            <button class="border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue" @click="addSelectedPosts">Add to Menu</button>
          </div>
        </div>

        <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
          <h2 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Custom Links</h2>
          <div class="p-4 text-sm space-y-2">
            <input v-model="customUrl" type="text" placeholder="URL" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
            <input v-model="customLabel" type="text" placeholder="Link Text" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
            <button class="border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue" @click="addCustomLink">Add to Menu</button>
          </div>
        </div>
      </div>

      <!-- Menu structure -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">{{ currentMenu.name }} Structure</h2>
        <p class="text-ys-faint text-xs px-4 pt-3">Drag items to reorder.</p>
        <div class="p-4 space-y-2">
          <div
            v-for="menuItem in currentMenu.items"
            :key="menuItem.id"
            draggable="true"
            class="border rounded-sm p-3 cursor-move bg-[#f6f7f7] transition-all"
            :class="[
              draggedId === menuItem.id ? 'opacity-40' : '',
              dragOverId === menuItem.id && draggedId && draggedId !== menuItem.id ? 'border-ys-blue ring-2 ring-ys-blue' : 'border-ys-border',
            ]"
            @dragstart="handleDragStart(menuItem.id)"
            @dragover.prevent="handleDragOver(menuItem.id)"
            @drop.prevent="handleDrop(menuItem.id)"
            @dragend="handleDragEnd"
          >
            <div class="flex items-center justify-between">
              <span class="text-sm"><span class="text-ys-faint mr-1">⠿</span>{{ menuItem.label }} <span class="text-ys-faint text-xs">({{ menuItem.type }})</span></span>
              <button class="text-ys-red text-xs hover:underline" @click="handleRemove(menuItem.id)">Remove</button>
            </div>
          </div>
          <p v-if="!currentMenu.items.length" class="text-ys-faint text-sm text-center py-6">Add items from the left panel.</p>
        </div>
        <div class="px-4 py-3 border-t border-ys-border bg-[#f6f7f7]">
          <button class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-1.5 rounded-sm" @click="handleSave">Save Menu</button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
