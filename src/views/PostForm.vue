<script setup>
import { reactive, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import ContentEditor from '../components/ContentEditor.vue'
import FeaturedImageBox from '../components/FeaturedImageBox.vue'
import PublishBox from '../components/PublishBox.vue'
import { postsState, addPost, updatePost, trashPosts } from '../data/posts'
import { categoriesState, addCategory } from '../data/categories'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => route.name === 'post-edit')
const existing = computed(() =>
  isEdit.value ? postsState.list.find(p => p.id === Number(route.params.id)) : null
)

const form = reactive({
  title: existing.value?.title ?? '',
  content: existing.value?.content ?? '',
  excerpt: existing.value?.excerpt ?? '',
  category: existing.value?.category ?? 'Uncategorized',
  tags: existing.value ? [...existing.value.tags] : [],
  featuredImage: existing.value?.featuredImage ?? '',
  seoDescription: existing.value?.seoDescription ?? '',
  status: existing.value?.status ?? 'Draft',
})

const tagInput = ref('')
const newCategory = ref('')
const errors = reactive({ title: '' })
const saved = ref(false)

function addTag() {
  const val = tagInput.value.trim().replace(/,$/, '')
  if (val && !form.tags.includes(val)) form.tags.push(val)
  tagInput.value = ''
}
function removeTag(tag) {
  form.tags = form.tags.filter(t => t !== tag)
}
function handleNewCategory() {
  if (!newCategory.value.trim()) return
  addCategory(newCategory.value)
  form.category = newCategory.value.trim()
  newCategory.value = ''
}

function validate() {
  errors.title = form.title.trim() ? '' : 'A title is required.'
  return !errors.title
}

function persist(statusOverride) {
  if (!validate()) return
  const payload = { ...form, status: statusOverride ?? form.status, date: new Date().toISOString().slice(0, 10) }
  if (isEdit.value) {
    updatePost(existing.value.id, payload)
  } else {
    addPost(payload)
  }
  saved.value = true
  setTimeout(() => router.push({ path: '/posts', query: { success: isEdit.value ? 'updated' : 'added' } }), 500)
}

function handleTrash() {
  if (!isEdit.value) return
  if (confirm('Move this post to Trash?')) {
    trashPosts([existing.value.id])
    router.push({ path: '/posts', query: { success: 'trashed' } })
  }
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center gap-3 mb-1 flex-wrap">
      <h1 class="text-2xl font-normal">{{ isEdit ? 'Edit Post' : 'Add New Post' }}</h1>
      <router-link to="/posts" class="text-sm text-ys-blue hover:underline mt-1">&larr; Back to Posts</router-link>
    </div>

    <p v-if="isEdit && !existing" class="text-ys-red mt-4">Post not found.</p>

    <template v-else>
      <transition name="fade">
        <div v-if="saved" class="mb-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">
          {{ isEdit ? 'Post updated.' : 'Post added.' }} Redirecting&hellip;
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

          <ContentEditor v-model="form.content" placeholder="Start writing your post…" />

          <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
            <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Excerpt</h3>
            <div class="p-4">
              <textarea
                v-model="form.excerpt"
                rows="3"
                placeholder="Optional short summary shown in listings and search results."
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
            entity-label="Post"
            @submit="persist()"
            @save-draft="persist('Draft')"
            @trash="handleTrash"
          />

          <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
            <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Categories</h3>
            <div class="p-4 text-sm space-y-2 max-h-40 overflow-y-auto">
              <label v-for="cat in categoriesState.list" :key="cat.id" class="flex items-center gap-2">
                <input type="radio" name="category" :value="cat.name" v-model="form.category">
                {{ cat.name }}
              </label>
            </div>
            <div class="flex gap-2 px-4 pb-4">
              <input
                v-model="newCategory"
                type="text"
                placeholder="Add new category"
                class="flex-1 border border-ys-input rounded-sm px-2 py-1.5 text-sm focus:border-ys-bluelight focus:outline-none"
                @keyup.enter="handleNewCategory"
              >
              <button type="button" class="border border-ys-border bg-white text-sm px-3 py-1.5 rounded-sm hover:border-ys-blue" @click="handleNewCategory">Add</button>
            </div>
          </div>

          <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
            <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Tags</h3>
            <div class="p-4 text-sm space-y-2">
              <input
                v-model="tagInput"
                type="text"
                placeholder="Add a tag and press Enter"
                class="w-full border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none"
                @keyup.enter="addTag"
              >
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in form.tags"
                  :key="tag"
                  class="inline-flex items-center gap-1 bg-[#f0f0f1] border border-ys-border rounded-full px-2 py-0.5 text-xs"
                >
                  {{ tag }}
                  <button type="button" class="text-ys-faint hover:text-ys-red" @click="removeTag(tag)">&times;</button>
                </span>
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
