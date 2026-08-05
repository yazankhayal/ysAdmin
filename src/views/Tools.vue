<script setup>
import { ref } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'

const toast = ref('')
function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2500) }

function runExport() { showToast('Export file generated (demo only — no real download).') }
function runImport() { showToast('Import simulated (demo only — no data was changed).') }

const healthChecks = [
  { label: 'PHP version is up to date', status: 'good' },
  { label: 'Database tables are optimized', status: 'good' },
  { label: 'HTTPS is enforced site-wide', status: 'good' },
  { label: '2 plugins have available updates', status: 'warning' },
  { label: 'Scheduled events are running on time', status: 'good' },
]

const statusStyles = {
  good: { dot: 'bg-[#00a32a]', text: 'text-[#00a32a]', label: 'Good' },
  warning: { dot: 'bg-[#dba617]', text: 'text-[#996800]', label: 'Recommended' },
  critical: { dot: 'bg-[#d63638]', text: 'text-[#d63638]', label: 'Critical' },
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-4">Tools</h1>

    <transition name="fade">
      <div v-if="toast" class="mb-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-5xl">

      <!-- Site Health -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)] lg:col-span-2">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Site Health Status</h2>
        <div class="p-4">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-14 h-14 rounded-full border-4 border-[#00a32a] flex items-center justify-center text-sm font-bold text-[#00a32a]">80%</div>
            <div>
              <p class="font-semibold text-sm">Your site looks good</p>
              <p class="text-ys-muted text-xs">A few recommended improvements are listed below.</p>
            </div>
          </div>
          <ul class="divide-y divide-ys-border text-sm">
            <li v-for="check in healthChecks" :key="check.label" class="flex items-center justify-between py-2">
              <span class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full" :class="statusStyles[check.status].dot"></span>
                {{ check.label }}
              </span>
              <span class="text-xs font-medium" :class="statusStyles[check.status].text">{{ statusStyles[check.status].label }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Available Tools -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Available Tools</h2>
        <div class="p-4 space-y-4 text-sm">
          <div>
            <p class="font-semibold mb-1">Category/Tag Converter</p>
            <p class="text-ys-muted text-xs mb-2">Convert existing categories to tags or tags to categories.</p>
            <button class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue">Open Converter</button>
          </div>
          <div>
            <p class="font-semibold mb-1">Regenerate Thumbnails</p>
            <p class="text-ys-muted text-xs mb-2">Rebuild media thumbnail sizes after a theme change.</p>
            <button class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue">Regenerate</button>
          </div>
        </div>
      </div>

      <!-- Export -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Export Content</h2>
        <div class="p-4 text-sm">
          <p class="text-ys-muted mb-3">Download an XML file of your posts, pages, comments, and other content.</p>
          <div class="space-y-1.5 mb-3">
            <label class="flex items-center gap-2"><input type="radio" name="exportType" checked> All content</label>
            <label class="flex items-center gap-2"><input type="radio" name="exportType"> Posts</label>
            <label class="flex items-center gap-2"><input type="radio" name="exportType"> Pages</label>
          </div>
          <button class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-1.5 rounded-sm" @click="runExport">Download Export File</button>
        </div>
      </div>

      <!-- Import -->
      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)] lg:col-span-2">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Import Content</h2>
        <div class="p-4 text-sm">
          <p class="text-ys-muted mb-3">Import posts, pages, comments, and media from another YS site's export file.</p>
          <div class="border-2 border-dashed border-ys-border rounded-sm p-6 text-center mb-3">
            <p class="text-ys-faint text-sm">Drag a YS export file here, or</p>
            <button class="text-ys-blue text-sm hover:underline mt-1">choose a file</button>
          </div>
          <button class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue" @click="runImport">Run Importer</button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
