<script setup>
import { ref } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { widgetCatalog, widgetAreasState, addWidget, removeWidget, moveWidgetWithinArea, moveWidgetBetweenAreas } from '../data/widgetAreas'

const toast = ref('')
const draggedId = ref(null)
const draggedFrom = ref(null)
const dragOverId = ref(null)

function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2200) }

function handleAdd(area, type) {
  addWidget(area, type)
  showToast('Widget added.')
}
function handleRemove(area, id) {
  removeWidget(area, id)
  showToast('Widget removed.')
}

function handleDragStart(area, id) {
  draggedId.value = id
  draggedFrom.value = area
}
function handleDragOverItem(id) {
  dragOverId.value = id
}
function handleDropOnItem(area, id) {
  if (draggedId.value == null) return
  if (draggedFrom.value === area) {
    moveWidgetWithinArea(area, draggedId.value, id)
  } else {
    moveWidgetBetweenAreas(draggedFrom.value, area, draggedId.value)
  }
  resetDrag()
}
function handleDropOnArea(area) {
  if (draggedId.value == null) return
  if (draggedFrom.value !== area) {
    moveWidgetBetweenAreas(draggedFrom.value, area, draggedId.value)
  }
  resetDrag()
}
function resetDrag() {
  draggedId.value = null
  draggedFrom.value = null
  dragOverId.value = null
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-1">Widgets</h1>
    <p class="text-ys-faint text-xs mb-4">Drag widgets into an area, drag within an area to reorder, or use "Add" / "Remove".</p>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <!-- Available Widgets -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)] h-fit">
        <h2 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Available Widgets</h2>
        <div class="p-3 space-y-2">
          <div
            v-for="w in widgetCatalog"
            :key="w.type"
            class="border border-ys-border rounded-sm p-3 hover:border-ys-blue"
          >
            <p class="font-medium text-sm">{{ w.name }}</p>
            <p class="text-ys-faint text-xs mb-2">{{ w.description }}</p>
            <div class="flex gap-2">
              <button class="text-xs border border-ys-border bg-white px-2 py-1 rounded-sm hover:border-ys-blue hover:text-ys-blue" @click="handleAdd('sidebar', w.type)">Add to Sidebar</button>
              <button class="text-xs border border-ys-border bg-white px-2 py-1 rounded-sm hover:border-ys-blue hover:text-ys-blue" @click="handleAdd('footer', w.type)">Add to Footer</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar area -->
      <div
        class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)] h-fit"
        @dragover.prevent
        @drop.prevent="handleDropOnArea('sidebar')"
      >
        <h2 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Sidebar</h2>
        <div class="p-3 space-y-2 min-h-[80px]">
          <div
            v-for="w in widgetAreasState.sidebar"
            :key="w.id"
            draggable="true"
            class="border rounded-sm p-3 cursor-move bg-[#f6f7f7] transition-all"
            :class="[
              draggedId === w.id ? 'opacity-40' : '',
              dragOverId === w.id && draggedId && draggedId !== w.id ? 'border-ys-blue ring-2 ring-ys-blue' : 'border-ys-border',
            ]"
            @dragstart="handleDragStart('sidebar', w.id)"
            @dragover.prevent="handleDragOverItem(w.id)"
            @drop.prevent.stop="handleDropOnItem('sidebar', w.id)"
            @dragend="resetDrag"
          >
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium"><span class="text-ys-faint mr-1">⠿</span>{{ w.title }}</span>
              <button class="text-ys-red text-xs hover:underline" @click="handleRemove('sidebar', w.id)">Remove</button>
            </div>
          </div>
          <p v-if="!widgetAreasState.sidebar.length" class="text-ys-faint text-xs text-center py-4">Drag widgets here.</p>
        </div>
      </div>

      <!-- Footer area -->
      <div
        class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)] h-fit"
        @dragover.prevent
        @drop.prevent="handleDropOnArea('footer')"
      >
        <h2 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Footer</h2>
        <div class="p-3 space-y-2 min-h-[80px]">
          <div
            v-for="w in widgetAreasState.footer"
            :key="w.id"
            draggable="true"
            class="border rounded-sm p-3 cursor-move bg-[#f6f7f7] transition-all"
            :class="[
              draggedId === w.id ? 'opacity-40' : '',
              dragOverId === w.id && draggedId && draggedId !== w.id ? 'border-ys-blue ring-2 ring-ys-blue' : 'border-ys-border',
            ]"
            @dragstart="handleDragStart('footer', w.id)"
            @dragover.prevent="handleDragOverItem(w.id)"
            @drop.prevent.stop="handleDropOnItem('footer', w.id)"
            @dragend="resetDrag"
          >
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium"><span class="text-ys-faint mr-1">⠿</span>{{ w.title }}</span>
              <button class="text-ys-red text-xs hover:underline" @click="handleRemove('footer', w.id)">Remove</button>
            </div>
          </div>
          <p v-if="!widgetAreasState.footer.length" class="text-ys-faint text-xs text-center py-4">Drag widgets here.</p>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
