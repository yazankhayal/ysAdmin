import { reactive } from 'vue'

let nextId = 7

function slugify(name) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export const categoriesState = reactive({
  list: [
    { id: 1, name: 'Uncategorized', slug: 'uncategorized', description: '', parent: '', count: 2 },
    { id: 2, name: 'Engineering', slug: 'engineering', description: 'Technical write-ups and release notes.', parent: '', count: 2 },
    { id: 3, name: 'DevOps', slug: 'devops', description: 'Servers, deployment, and infrastructure.', parent: '', count: 1 },
    { id: 4, name: 'Personal', slug: 'personal', description: '', parent: '', count: 1 },
    { id: 5, name: 'Hobbies', slug: 'hobbies', description: 'Mini 4WD, Beyblade, and other hobby posts.', parent: 'Personal', count: 0 },
    { id: 6, name: 'Announcements', slug: 'announcements', description: '', parent: '', count: 0 },
  ],
})

// Flat list of category names — used wherever a simple string list is
// needed (e.g. the post editor's category picker).
export const categoryNames = () => categoriesState.list.map(c => c.name)

export function addCategory(input) {
  const name = (typeof input === 'string' ? input : input.name || '').trim()
  if (!name) return
  const existing = categoriesState.list.find(c => c.name.toLowerCase() === name.toLowerCase())
  if (existing) return existing
  const category = {
    id: nextId++,
    name,
    slug: (typeof input === 'object' && input.slug) || slugify(name),
    description: (typeof input === 'object' && input.description) || '',
    parent: (typeof input === 'object' && input.parent) || '',
    count: 0,
  }
  categoriesState.list.push(category)
  return category
}

export function updateCategory(id, changes) {
  const idx = categoriesState.list.findIndex(c => c.id === id)
  if (idx !== -1) categoriesState.list[idx] = { ...categoriesState.list[idx], ...changes }
}

export function deleteCategories(ids) {
  categoriesState.list = categoriesState.list.filter(c => !ids.includes(c.id))
}
