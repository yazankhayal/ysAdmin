<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { commentsState, updateCommentStatus, deleteComments } from '../data/comments'

const search = ref('')
const statusFilter = ref('All')
const selected = ref([])
const toast = ref('')
const replyOpenId = ref(null)
const replyText = ref('')

const statuses = ['All', 'Pending', 'Approved', 'Spam', 'Trash']

const counts = computed(() => ({
  All: commentsState.list.filter(c => c.status !== 'Trash').length,
  Pending: commentsState.list.filter(c => c.status === 'Pending').length,
  Approved: commentsState.list.filter(c => c.status === 'Approved').length,
  Spam: commentsState.list.filter(c => c.status === 'Spam').length,
  Trash: commentsState.list.filter(c => c.status === 'Trash').length,
}))

const filtered = computed(() => {
  let list = commentsState.list
  if (statusFilter.value === 'All') list = list.filter(c => c.status !== 'Trash')
  else list = list.filter(c => c.status === statusFilter.value)
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(c => c.author.toLowerCase().includes(q) || c.content.toLowerCase().includes(q))
  return list
})

const allSelected = computed(() =>
  filtered.value.length > 0 && filtered.value.every(c => selected.value.includes(c.id))
)

function toggleSelectAll() {
  if (allSelected.value) {
    selected.value = selected.value.filter(id => !filtered.value.some(c => c.id === id))
  } else {
    selected.value = [...new Set([...selected.value, ...filtered.value.map(c => c.id)])]
  }
}
function toggleRow(id) {
  const idx = selected.value.indexOf(id)
  if (idx === -1) selected.value.push(id)
  else selected.value.splice(idx, 1)
}
function showToast(msg) { toast.value = msg; setTimeout(() => { toast.value = '' }, 2500) }

function setStatus(comment, status) {
  updateCommentStatus(comment.id, status)
  showToast(status === 'Approved' ? 'Comment approved.' : `Marked as ${status.toLowerCase()}.`)
}
function trashSelected() {
  if (!selected.value.length) return
  selected.value.forEach(id => updateCommentStatus(id, 'Trash'))
  showToast('Moved to Trash.')
  selected.value = []
}
function toggleReply(id) {
  replyOpenId.value = replyOpenId.value === id ? null : id
  replyText.value = ''
}
function sendReply(comment) {
  showToast(`Reply sent to ${comment.author}.`)
  replyOpenId.value = null
}

const statusBadge = {
  Approved: 'bg-[#00a32a]/10 text-[#00a32a]',
  Pending: 'bg-[#dba617]/10 text-[#996800]',
  Spam: 'bg-[#d63638]/10 text-[#d63638]',
  Trash: 'bg-[#787c82]/10 text-[#50575e]',
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-1">Comments</h1>

    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">{{ toast }}</div>
    </transition>

    <div class="flex items-center gap-3 text-sm mb-3 mt-3 flex-wrap">
      <template v-for="(s, i) in statuses" :key="s">
        <button
          class="hover:text-ys-bluehover"
          :class="statusFilter === s ? 'text-ys-text font-semibold' : 'text-ys-blue'"
          @click="statusFilter = s"
        >{{ s }} <span class="text-ys-faint">({{ counts[s] }})</span></button>
        <span v-if="i < statuses.length - 1" class="text-ys-border">|</span>
      </template>
    </div>

    <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
      <button
        class="text-sm border border-ys-border bg-white px-3 py-1.5 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-ys-red hover:text-ys-red"
        :disabled="!selected.length"
        @click="trashSelected"
      >Move to Trash ({{ selected.length }})</button>
      <input v-model="search" type="text" placeholder="Search comments..." class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none">
    </div>

    <div class="bg-white border border-ys-border rounded-sm overflow-x-auto shadow-[0_1px_1px_rgba(0,0,0,.04)]">
      <table class="w-full min-w-[640px] text-sm">
        <thead>
          <tr class="border-b border-ys-border bg-[#f6f7f7] text-left">
            <th class="w-10 px-3 py-2"><input type="checkbox" :checked="allSelected" @change="toggleSelectAll"></th>
            <th class="px-3 py-2 font-semibold hidden sm:table-cell">Author</th>
            <th class="px-3 py-2 font-semibold">Comment</th>
            <th class="px-3 py-2 font-semibold hidden md:table-cell">In Response To</th>
            <th class="px-3 py-2 font-semibold">Submitted On</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="comment in filtered" :key="comment.id">
            <tr class="border-b border-ys-border last:border-0 hover:bg-[#f6f7f7] group align-top">
              <td class="px-3 py-3"><input type="checkbox" :checked="selected.includes(comment.id)" @change="toggleRow(comment.id)"></td>
              <td class="px-3 py-3 hidden sm:table-cell">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-full bg-ys-blue text-white flex items-center justify-center text-[11px] font-bold shrink-0">{{ comment.author.charAt(0) }}</div>
                  <div>
                    <p class="font-medium">{{ comment.author }}</p>
                    <p class="text-ys-faint text-xs">{{ comment.email }}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-3">
                <p>{{ comment.content }}</p>
                <span class="text-xs px-1.5 py-0.5 rounded-full font-medium inline-block mt-1" :class="statusBadge[comment.status]">{{ comment.status }}</span>
                <div class="text-xs text-ys-faint opacity-0 group-hover:opacity-100 transition-opacity space-x-2 mt-1.5">
                  <button v-if="comment.status !== 'Approved'" class="text-ys-blue hover:underline" @click="setStatus(comment, 'Approved')">Approve</button>
                  <button v-else class="text-ys-blue hover:underline" @click="setStatus(comment, 'Pending')">Unapprove</button>
                  <span>|</span>
                  <button class="text-ys-blue hover:underline" @click="toggleReply(comment.id)">Reply</button>
                  <span>|</span>
                  <button v-if="comment.status !== 'Spam'" class="text-ys-red hover:underline" @click="setStatus(comment, 'Spam')">Spam</button>
                  <span>|</span>
                  <button v-if="comment.status !== 'Trash'" class="text-ys-red hover:underline" @click="setStatus(comment, 'Trash')">Trash</button>
                  <button v-else class="text-ys-red hover:underline" @click="deleteComments([comment.id])">Delete Permanently</button>
                </div>
                <div v-if="replyOpenId === comment.id" class="mt-2 max-w-md">
                  <textarea v-model="replyText" rows="3" placeholder="Write a reply..." class="w-full border border-ys-input rounded-sm px-2 py-1.5 text-sm focus:border-ys-bluelight focus:outline-none"></textarea>
                  <div class="flex gap-2 mt-1.5">
                    <button class="bg-ys-blue hover:bg-ys-bluehover text-white text-xs px-3 py-1.5 rounded-sm" @click="sendReply(comment)">Reply</button>
                    <button class="text-xs text-ys-blue hover:underline" @click="replyOpenId = null">Cancel</button>
                  </div>
                </div>
              </td>
              <td class="px-3 py-3 hidden md:table-cell text-ys-blue hover:underline">
                <a href="#">{{ comment.inResponseTo }}</a>
              </td>
              <td class="px-3 py-3 text-ys-muted whitespace-nowrap">{{ comment.date }}</td>
            </tr>
          </template>
          <tr v-if="!filtered.length"><td colspan="5" class="px-3 py-8 text-center text-ys-faint">No comments found.</td></tr>
        </tbody>
      </table>
    </div>
    <p class="text-ys-muted text-sm mt-3">{{ filtered.length }} item{{ filtered.length === 1 ? '' : 's' }}</p>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
