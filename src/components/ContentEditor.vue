<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Start writing…' },
})
const emit = defineEmits(['update:modelValue'])

const textarea = ref(null)

function wrapSelection(before, after = before) {
  const el = textarea.value
  if (!el) return
  const start = el.selectionStart
  const end = el.selectionEnd
  const value = props.modelValue
  const selected = value.slice(start, end) || 'text'
  const next = value.slice(0, start) + before + selected + after + value.slice(end)
  emit('update:modelValue', next)
  requestAnimationFrame(() => {
    el.focus()
    el.selectionStart = start + before.length
    el.selectionEnd = start + before.length + selected.length
  })
}

function prefixLines(prefix) {
  const el = textarea.value
  if (!el) return
  const start = el.selectionStart
  const end = el.selectionEnd
  const value = props.modelValue
  const lineStart = value.lastIndexOf('\n', start - 1) + 1
  const lineEnd = value.indexOf('\n', end)
  const block = value.slice(lineStart, lineEnd === -1 ? value.length : lineEnd)
  const prefixed = block.split('\n').map(line => (line.startsWith(prefix) ? line : prefix + line)).join('\n')
  const next = value.slice(0, lineStart) + prefixed + value.slice(lineEnd === -1 ? value.length : lineEnd)
  emit('update:modelValue', next)
  requestAnimationFrame(() => el.focus())
}

function insertLink() {
  const url = window.prompt('Link URL', 'https://')
  if (url) wrapSelection('[', `](${url})`)
}

const tools = [
  { label: 'B', title: 'Bold', action: () => wrapSelection('**'), style: 'font-bold' },
  { label: 'I', title: 'Italic', action: () => wrapSelection('*'), style: 'italic' },
  { label: 'H', title: 'Heading', action: () => prefixLines('## '), style: 'font-bold' },
  { label: '\u201C', title: 'Quote', action: () => prefixLines('> '), style: '' },
  { label: '\u2022', title: 'Bullet list', action: () => prefixLines('- '), style: '' },
  { label: '1.', title: 'Numbered list', action: () => prefixLines('1. '), style: '' },
  { label: '\ud83d\udd17', title: 'Link', action: insertLink, style: '' },
]
</script>

<template>
  <div class="border border-ys-input rounded-sm overflow-hidden bg-white">
    <div class="flex items-center gap-1 border-b border-ys-border bg-[#f6f7f7] px-2 py-1.5">
      <button
        v-for="tool in tools"
        :key="tool.title"
        type="button"
        :title="tool.title"
        class="w-7 h-7 flex items-center justify-center rounded-sm text-sm text-ys-muted hover:bg-white hover:text-ys-text hover:shadow-sm"
        :class="tool.style"
        @click="tool.action"
      >{{ tool.label }}</button>
      <span class="ml-auto text-[11px] text-ys-faint pr-1">Markdown-style formatting</span>
    </div>
    <textarea
      ref="textarea"
      :value="modelValue"
      :placeholder="placeholder"
      rows="12"
      class="w-full px-3 py-3 text-sm focus:outline-none resize-y"
      @input="emit('update:modelValue', $event.target.value)"
    ></textarea>
  </div>
</template>
