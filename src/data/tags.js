import { reactive } from 'vue'

let nextId = 9

function slugify(name) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export const tagsState = reactive({
  list: [
    { id: 1, name: 'laravel', slug: 'laravel', description: '', count: 1 },
    { id: 2, name: 'release', slug: 'release', description: '', count: 1 },
    { id: 3, name: 'performance', slug: 'performance', description: 'Speed and optimization write-ups.', count: 1 },
    { id: 4, name: 'mysql', slug: 'mysql', description: '', count: 1 },
    { id: 5, name: 'tamiya', slug: 'tamiya', description: '', count: 1 },
    { id: 6, name: 'beyblade', slug: 'beyblade', description: '', count: 1 },
    { id: 7, name: 'nginx', slug: 'nginx', description: '', count: 1 },
    { id: 8, name: 'php-fpm', slug: 'php-fpm', description: '', count: 1 },
  ],
})

export function addTag(input) {
  const name = (typeof input === 'string' ? input : input.name || '').trim()
  if (!name) return
  const existing = tagsState.list.find(t => t.name.toLowerCase() === name.toLowerCase())
  if (existing) return existing
  const tag = {
    id: nextId++,
    name,
    slug: (typeof input === 'object' && input.slug) || slugify(name),
    description: (typeof input === 'object' && input.description) || '',
    count: 0,
  }
  tagsState.list.push(tag)
  return tag
}

export function updateTag(id, changes) {
  const idx = tagsState.list.findIndex(t => t.id === id)
  if (idx !== -1) tagsState.list[idx] = { ...tagsState.list[idx], ...changes }
}

export function deleteTags(ids) {
  tagsState.list = tagsState.list.filter(t => !ids.includes(t.id))
}
