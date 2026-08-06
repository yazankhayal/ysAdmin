<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { colorSchemes } from '../data/colorSchemes'
import { colorSchemeState, setColorScheme } from '../store/colorScheme'

const router = useRouter()

const settings = reactive({
  siteTitle: 'Yazan Khayal',
  tagline: 'An admin dashboard UI',
  showTagline: true,
  layout: 'right-sidebar',
})

const activeSection = ref('identity')
const saved = ref(false)

const sections = [
  { key: 'identity', label: 'Site Identity' },
  { key: 'colors', label: 'Colors' },
  { key: 'layout', label: 'Layout' },
]

function handlePublish() {
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}
</script>

<template>
  <div class="min-h-screen flex flex-col md:flex-row font-sans text-[13px] text-ys-text">
    <!-- Settings panel -->
    <div class="w-full md:w-[320px] shrink-0 bg-white border-r border-ys-border min-h-screen">
      <div class="flex items-center gap-2 px-4 py-3 border-b border-ys-border bg-[#f6f7f7]">
        <router-link to="/appearance" class="text-ys-faint hover:text-ys-text text-lg leading-none" title="Back to Themes">&larr;</router-link>
        <div>
          <p class="font-semibold text-sm">Customize</p>
          <p class="text-ys-faint text-xs">{{ settings.siteTitle }}</p>
        </div>
      </div>

      <transition name="fade">
        <div v-if="saved" class="m-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm">Published.</div>
      </transition>

      <div class="divide-y divide-ys-border">
        <div v-for="section in sections" :key="section.key">
          <button
            class="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-[#f6f7f7]"
            @click="activeSection = activeSection === section.key ? '' : section.key"
          >
            {{ section.label }}
            <span class="text-ys-faint">{{ activeSection === section.key ? '▾' : '▸' }}</span>
          </button>

          <div v-if="activeSection === section.key" class="px-4 pb-4 space-y-3 text-sm">
            <template v-if="section.key === 'identity'">
              <div>
                <label class="block font-semibold mb-1">Site Title</label>
                <input v-model="settings.siteTitle" type="text" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
              </div>
              <div>
                <label class="block font-semibold mb-1">Tagline</label>
                <input v-model="settings.tagline" type="text" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
              </div>
              <label class="flex items-center gap-2">
                <input v-model="settings.showTagline" type="checkbox">
                Display tagline
              </label>
            </template>

            <template v-else-if="section.key === 'colors'">
              <p class="text-ys-faint text-xs">Uses the same scheme options as your admin Profile.</p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="scheme in colorSchemes"
                  :key="scheme.key"
                  type="button"
                  class="flex items-center gap-1.5 border rounded-sm px-2 py-1.5 text-xs"
                  :class="colorSchemeState.current === scheme.key ? 'border-ys-blue ring-1 ring-ys-blue' : 'border-ys-border'"
                  @click="setColorScheme(scheme.key)"
                >
                  <span class="w-3 h-3 rounded-full" :style="{ background: scheme.vars.blue }"></span>
                  {{ scheme.name }}
                </button>
              </div>
            </template>

            <template v-else-if="section.key === 'layout'">
              <label class="flex items-center gap-2">
                <input type="radio" name="layout" value="right-sidebar" v-model="settings.layout">
                Right sidebar
              </label>
              <label class="flex items-center gap-2">
                <input type="radio" name="layout" value="left-sidebar" v-model="settings.layout">
                Left sidebar
              </label>
              <label class="flex items-center gap-2">
                <input type="radio" name="layout" value="full-width" v-model="settings.layout">
                Full width, no sidebar
              </label>
            </template>
          </div>
        </div>
      </div>

      <div class="px-4 py-3 border-t border-ys-border sticky bottom-0 bg-white">
        <button class="w-full bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-2 rounded-sm" @click="handlePublish">Publish</button>
      </div>
    </div>

    <!-- Live preview -->
    <div class="flex-1 bg-[#f0f0f1] p-6 overflow-auto">
      <div class="bg-white border border-ys-border rounded-sm shadow-sm max-w-3xl mx-auto">
        <div class="p-8 text-center border-b border-ys-border">
          <h1 class="text-3xl font-bold">{{ settings.siteTitle }}</h1>
          <p v-if="settings.showTagline" class="text-ys-muted mt-1">{{ settings.tagline }}</p>
        </div>
        <div class="flex" :class="settings.layout === 'left-sidebar' ? 'flex-row-reverse' : ''">
          <div class="flex-1 p-6" :class="settings.layout === 'full-width' ? '' : 'border-r border-ys-border'">
            <h2 class="font-semibold mb-2">Hello world!</h2>
            <p class="text-ys-muted text-sm">Welcome to YS. This is your first post. Edit or delete it, then start writing!</p>
          </div>
          <div v-if="settings.layout !== 'full-width'" class="w-48 p-6 text-sm text-ys-muted">
            <p class="font-semibold text-ys-text mb-2">Sidebar</p>
            <p>Search, recent posts, and categories preview live here.</p>
          </div>
        </div>
      </div>
      <p class="text-center text-ys-faint text-xs mt-4">Live preview &mdash; this reflects changes on the left instantly, nothing is saved until you click Publish.</p>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
