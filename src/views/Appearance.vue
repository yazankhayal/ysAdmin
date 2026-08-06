<script setup>
import { ref } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { themesState, activateTheme } from '../data/themes'

const toast = ref('')

function activate(theme) {
  activateTheme(theme.id)
  toast.value = `Theme "${theme.name}" activated.`
  setTimeout(() => { toast.value = '' }, 2500)
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-1 flex-wrap gap-2">
      <h1 class="text-2xl font-normal">
        Themes
        <router-link to="/appearance/add" class="align-middle ml-2 bg-white border border-ys-border text-ys-blue text-xs px-3 py-1.5 rounded-sm hover:border-ys-blue">
          Add New
        </router-link>
      </h1>
    </div>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
      <div
        v-for="theme in themesState.installed"
        :key="theme.id"
        class="bg-white border rounded-sm overflow-hidden shadow-[0_1px_1px_rgba(0,0,0,.04)]"
        :class="theme.active ? 'border-ys-blue ring-1 ring-ys-blue' : 'border-ys-border'"
      >
        <div class="h-40 flex items-center justify-center" :style="{ background: theme.color + '22' }">
          <div class="w-16 h-16 rounded-sm" :style="{ background: theme.color }"></div>
        </div>
        <div class="p-4">
          <div class="flex items-center justify-between mb-1">
            <h3 class="font-semibold text-sm">{{ theme.name }}</h3>
            <span v-if="theme.active" class="text-xs bg-ys-blue text-white px-2 py-0.5 rounded-full font-medium">Active</span>
          </div>
          <p class="text-ys-faint text-xs mb-3">By {{ theme.author }}</p>
          <div class="flex gap-2">
            <button
              v-if="!theme.active"
              class="flex-1 border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue hover:text-ys-blue"
              @click="activate(theme)"
            >
              Activate
            </button>
            <button v-else class="flex-1 border border-ys-border bg-[#f6f7f7] text-sm px-3 py-1.5 rounded-sm text-ys-muted" disabled>
              Live Site
            </button>
            <router-link
              v-if="theme.active"
              to="/appearance/customize"
              class="flex-1 text-center border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue hover:text-ys-blue"
            >Customize</router-link>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
