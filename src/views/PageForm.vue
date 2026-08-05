<script setup>
import { reactive, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import ContentEditor from '../components/ContentEditor.vue'
import FeaturedImageBox from '../components/FeaturedImageBox.vue'
import PublishBox from '../components/PublishBox.vue'
import { pagesState, addPage, updatePage, trashPages } from '../data/pages'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => route.name === 'page-edit')
const existing = computed(() =>
  isEdit.value ? pagesState.list.find(p => p.id === Number(route.params.id)) : null
)

const templates = ['Default', 'Full Width', 'Landing Page', 'No Sidebar']

const possibleParents = computed(() =>
  pagesState.list.filter(p => !existing.value || p.id !== existing.value.id)
)

const form = reactive({
  title: existing.value?.title ?? '',
  content: existing.value?.content ?? '',
  excerpt: existing.value?.excerpt ?? '',
  featuredImage: existing.value?.featuredImage ?? '',
  seoDescription: existing.value?.seoDescription ?? '',
  parent: existing.value?.parent ?? '',
  template: existing.value?.template ?? 'Default',
  order: existing.value?.order ?? 0,
  status: existing.value?.status ?? 'Draft',
})

const errors = reactive({ title: '' })
const saved = ref(false)

function validate() {
  errors.title = form.title.trim() ? '' : 'A title is required.'
  return !errors.title
}

function persist(statusOverride) {
  if (!validate()) return
  const payload = { ...form, status: statusOverride ?? form.status, date: new Date().toISOString().slice(0, 10) }
  if (isEdit.value) {
    updatePage(existing.value.id, payload)
  } else {
    addPage(payload)
  }
  saved.value = true
  setTimeout(() => router.push({ path: '/pages', query: { success: isEdit.value ? 'updated' : 'added' } }), 500)
}

function handleTrash() {
  if (!isEdit.value) return
  if (confirm('Move this page to Trash?')) {
    trashPages([existing.value.id])
    router.push({ path: '/pages', query: { success: 'trashed' } })
  }
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center gap-3 mb-1 flex-wrap">
      <h1 class="text-2xl font-normal">{{ isEdit ? 'Edit Page' : 'Add New Page' }}</h1>
      <router-link to="/pages" class="text-sm text-ys-blue hover:underline mt-1">&larr; Back to Pages</router-link>
    </div>

    <p v-if="isEdit && !existing" class="text-ys-red mt-4">Page not found.</p>

    <template v-else>
      <transition name="fade">
        <div v-if="saved" class="mb-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">
          {{ isEdit ? 'Page updated.' : 'Page added.' }} Redirecting&hellip;
        </div>
      </transition>

      <div class="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-5 mt-4 items-start">
        <!-- Main column -->
        <div class="space-y-4 min-w-0">
          <div>
            <input
              v-model="form.title"
              type="text"
              placeholder="Add title"
              class="w-full text-2xl px-3 py-2.5 border border-ys-input rounded-sm bg-white focus:border-ys-bluelight focus:outline-none"
            >
            <p v-if="errors.title" class="text-ys-red text-xs mt-1">{{ errors.title }}</p>
          </div>

          <ContentEditor v-model="form.content" placeholder="Start writing your page…" />

          <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
            <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Excerpt</h3>
            <div class="p-4">
              <textarea
                v-model="form.excerpt"
                rows="3"
                placeholder="Optional short summary."
                class="w-full border border-ys-input rounded-sm px-2 py-1.5 text-sm focus:border-ys-bluelight focus:outline-none"
              ></textarea>
            </div>
          </div>

          <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
            <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">SEO Description</h3>
            <div class="p-4">
              <textarea
                v-model="form.seoDescription"
                rows="2"
                placeholder="Meta description shown in search engine results."
                class="w-full border border-ys-input rounded-sm px-2 py-1.5 text-sm focus:border-ys-bluelight focus:outline-none"
              ></textarea>
              <p class="text-ys-faint text-xs mt-1">{{ form.seoDescription.length }}/160 characters</p>
            </div>
          </div>
        </div>

        <!-- Sidebar column -->
        <div class="space-y-4 min-w-0">
          <PublishBox
            v-model:status="form.status"
            :is-edit="isEdit"
            entity-label="Page"
            @submit="persist()"
            @save-draft="persist('Draft')"
            @trash="handleTrash"
          />

          <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
            <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Page Attributes</h3>
            <div class="p-4 text-sm space-y-3">
              <div>
                <label class="block text-ys-muted mb-1">Parent</label>
                <select v-model="form.parent" class="w-full border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
                  <option value="">(no parent)</option>
                  <option v-for="p in possibleParents" :key="p.id" :value="p.title">{{ p.title }}</option>
                </select>
              </div>
              <div>
                <label class="block text-ys-muted mb-1">Template</label>
                <select v-model="form.template" class="w-full border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
                  <option v-for="t in templates" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
              <div>
                <label class="block text-ys-muted mb-1">Order</label>
                <input v-model.number="form.order" type="number" class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
              </div>
            </div>
          </div>

          <FeaturedImageBox v-model="form.featuredImage" />
        </div>
      </div>
    </template>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
