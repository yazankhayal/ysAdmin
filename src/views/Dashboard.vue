<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { dashboardLayout, defaultWidgets, moveWidget, toggleCollapsed, resetLayout } from '../store/dashboardLayout'
import AtAGlanceWidget from '../components/dashboard/AtAGlanceWidget.vue'
import ActivityWidget from '../components/dashboard/ActivityWidget.vue'
import QuickDraftWidget from '../components/dashboard/QuickDraftWidget.vue'
import EventsWidget from '../components/dashboard/EventsWidget.vue'

const welcomeVisible = ref(true)
const draggedId = ref(null)
const dragOverId = ref(null)

const widgetsById = Object.fromEntries(defaultWidgets.map(w => [w.id, w]))
const widgetComponents = {
  glance: AtAGlanceWidget,
  activity: ActivityWidget,
  quickdraft: QuickDraftWidget,
  events: EventsWidget,
}

const orderedWidgets = computed(() => dashboardLayout.order.map(id => widgetsById[id]))

function handleDragStart(id, e) {
  draggedId.value = id
  e.dataTransfer.effectAllowed = 'move'
}
function handleDragOver(id) {
  dragOverId.value = id
}
function handleDrop(id) {
  if (draggedId.value) moveWidget(draggedId.value, id)
  draggedId.value = null
  dragOverId.value = null
}
function handleDragEnd() {
  draggedId.value = null
  dragOverId.value = null
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
      <h1 class="text-2xl font-normal">Dashboard</h1>
      <button
        class="text-xs text-ys-blue hover:underline"
        @click="resetLayout"
      >
        Reset layout
      </button>
    </div>

    <!-- Stat cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
      <div class="bg-white border border-ys-border rounded-sm p-4 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <p class="text-ys-faint text-xs uppercase tracking-wide font-semibold mb-1">Users</p>
        <p class="text-2xl font-semibold">6</p>
        <router-link to="/users" class="text-xs text-ys-blue hover:underline">Manage users &rarr;</router-link>
      </div>
      <div class="bg-white border border-ys-border rounded-sm p-4 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <p class="text-ys-faint text-xs uppercase tracking-wide font-semibold mb-1">Posts</p>
        <p class="text-2xl font-semibold">12</p>
        <router-link to="/posts" class="text-xs text-ys-blue hover:underline">View all posts &rarr;</router-link>
      </div>
      <div class="bg-white border border-ys-border rounded-sm p-4 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <p class="text-ys-faint text-xs uppercase tracking-wide font-semibold mb-1">Comments</p>
        <p class="text-2xl font-semibold">7</p>
        <router-link to="/comments" class="text-xs text-ys-blue hover:underline">Moderate &rarr;</router-link>
      </div>
      <div class="bg-white border border-ys-border rounded-sm p-4 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <p class="text-ys-faint text-xs uppercase tracking-wide font-semibold mb-1">Storage Used</p>
        <p class="text-2xl font-semibold">340 MB</p>
        <router-link to="/media" class="text-xs text-ys-blue hover:underline">Media library &rarr;</router-link>
      </div>
    </div>

    <!-- Welcome panel -->
    <div
      v-if="welcomeVisible"
      class="bg-white border border-ys-border rounded-sm p-6 mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)] relative"
    >
      <button class="absolute top-3 right-3 text-ys-faint hover:text-ys-red" @click="welcomeVisible = false">✕</button>
      <h2 class="text-xl font-normal mb-1">Welcome to YS!</h2>
      <p class="text-ys-muted mb-4">We've assembled some links to get you started.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 class="uppercase text-xs text-ys-faint font-semibold tracking-wide mb-2">Get Started</h3>
          <a class="inline-block bg-ys-blue text-white text-sm px-3 py-1.5 rounded-sm mb-2 hover:bg-ys-bluehover">Customize Your Site</a>
          <p class="text-sm"><a href="#" class="text-ys-blue hover:underline">or, change your theme completely</a></p>
        </div>
        <div>
          <h3 class="uppercase text-xs text-ys-faint font-semibold tracking-wide mb-2">Next Steps</h3>
          <ul class="space-y-2 text-sm">
            <li>✚ <a href="#" class="text-ys-blue hover:underline">Write your first blog post</a></li>
            <li>▤ <a href="#" class="text-ys-blue hover:underline">Add an About page</a></li>
            <li>☰ <router-link to="/users" class="text-ys-blue hover:underline">Manage your users</router-link></li>
          </ul>
        </div>
      </div>
    </div>

    <p class="text-ys-faint text-xs mb-2">Drag a widget's header to reorder it, or click ⌃ to collapse.</p>

    <!-- Widget grid — draggable, reorderable, collapsible, persisted -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div
        v-for="widget in orderedWidgets"
        :key="widget.id"
        class="bg-white border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)] transition-all"
        :class="[
          draggedId === widget.id ? 'opacity-40' : '',
          dragOverId === widget.id && draggedId && draggedId !== widget.id ? 'border-ys-blue ring-2 ring-ys-blue' : 'border-ys-border',
        ]"
        @dragover.prevent="handleDragOver(widget.id)"
        @drop.prevent="handleDrop(widget.id)"
      >
        <h2
          draggable="true"
          class="text-sm font-semibold px-4 py-3 border-b border-ys-border flex items-center justify-between cursor-move select-none hover:bg-[#f6f7f7]"
          @dragstart="handleDragStart(widget.id, $event)"
          @dragend="handleDragEnd"
        >
          <span class="flex items-center gap-2">
            <span class="text-ys-faint" title="Drag to reorder">⠿</span>
            {{ widget.title }}
          </span>
          <button
            class="text-ys-faint hover:text-ys-text w-5 h-5 flex items-center justify-center"
            :title="dashboardLayout.collapsed[widget.id] ? 'Expand' : 'Collapse'"
            @click.stop="toggleCollapsed(widget.id)"
          >
            {{ dashboardLayout.collapsed[widget.id] ? '▾' : '▴' }}
          </button>
        </h2>
        <component :is="widgetComponents[widget.id]" v-if="!dashboardLayout.collapsed[widget.id]" />
      </div>
    </div>

    <p class="text-center text-[#646970] text-xs mt-6">Thank you for creating with <a href="https://yazan-khayal.com/" target="_blank" rel="noopener noreferrer" class="text-ys-blue hover:underline">YS</a>.</p>
  </AdminLayout>
</template>
