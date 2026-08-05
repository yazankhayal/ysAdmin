<script setup>
const props = defineProps({
  status: { type: String, required: true },
  isEdit: { type: Boolean, default: false },
  entityLabel: { type: String, default: 'Post' },
})
const emit = defineEmits(['update:status', 'submit', 'saveDraft', 'trash'])
</script>

<template>
  <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
    <h3 class="text-sm font-semibold px-4 py-3 border-b border-ys-border">Publish</h3>
    <div class="p-4 text-sm space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-ys-muted">Status:</span>
        <select
          :value="status"
          class="border border-ys-input rounded-sm px-2 py-1 bg-white text-sm focus:border-ys-bluelight focus:outline-none"
          @change="emit('update:status', $event.target.value)"
        >
          <option>Draft</option>
          <option>Published</option>
          <option v-if="isEdit">Trash</option>
        </select>
      </div>
      <div class="flex items-center justify-between">
        <span class="text-ys-muted">Visibility:</span>
        <span class="font-medium">Public</span>
      </div>
      <div class="flex items-center justify-between">
        <span class="text-ys-muted">{{ isEdit ? 'Last modified:' : 'Publish:' }}</span>
        <span class="font-medium">Immediately</span>
      </div>
    </div>
    <div class="flex items-center justify-between px-4 py-3 border-t border-ys-border bg-[#f6f7f7]">
      <button
        v-if="isEdit"
        type="button"
        class="text-ys-red text-sm hover:underline"
        @click="emit('trash')"
      >
        Move to Trash
      </button>
      <button
        v-else
        type="button"
        class="text-ys-blue text-sm hover:underline"
        @click="emit('saveDraft')"
      >
        Save Draft
      </button>
      <button
        type="button"
        class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-1.5 rounded-sm shadow-[0_1px_0_var(--ys-bluehover)]"
        @click="emit('submit')"
      >
        {{ isEdit ? 'Update' : (status === 'Draft' ? 'Save Draft' : 'Publish') }}
      </button>
    </div>
  </div>
</template>
