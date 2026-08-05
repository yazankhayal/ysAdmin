import { reactive } from 'vue'

let nextId = 8

export const postsState = reactive({
  list: [
    { id: 1, title: 'Hello world!', author: 'Yazan Khayal', category: 'Uncategorized', tags: [], comments: 1, status: 'Published', date: '2026-07-01', content: 'Welcome to YS. This is your first post. Edit or delete it, then start writing!', excerpt: '', featuredImage: '', seoDescription: '' },
    { id: 2, title: 'Release notes — v2.4', author: 'Yazan Khayal', category: 'Engineering', tags: ['laravel', 'release'], comments: 3, status: 'Published', date: '2026-07-18', content: 'This release focuses on stability improvements and a handful of bug fixes across the platform.', excerpt: 'Stability improvements and bug fixes in this release.', featuredImage: '', seoDescription: '' },
    { id: 3, title: 'How we cut our slowest query from 15s to 1s', author: 'Yazan Khayal', category: 'Engineering', tags: ['performance', 'mysql'], comments: 5, status: 'Published', date: '2026-07-22', content: 'A deep dive into a non-sargable date predicate that was silently killing an index, and how we found it.', excerpt: 'A deep dive into a slow query and how we fixed it.', featuredImage: '', seoDescription: '' },
    { id: 4, title: 'Retro90s hobby blog — draft outline', author: 'Yazan Khayal', category: 'Personal', tags: ['tamiya', 'beyblade'], comments: 0, status: 'Draft', date: '2026-07-25', content: 'Draft outline for a series about getting back into 90s hobby collecting.', excerpt: '', featuredImage: '', seoDescription: '' },
    { id: 5, title: 'VPS optimization checklist for small server fleets', author: 'Yazan Khayal', category: 'DevOps', tags: ['nginx', 'php-fpm'], comments: 2, status: 'Draft', date: '2026-07-28', content: 'A short checklist for keeping a small fleet of low-memory VPS instances healthy under load.', excerpt: '', featuredImage: '', seoDescription: '' },
    { id: 6, title: 'Old announcement — Q1 maintenance window', author: 'Yazan Khayal', category: 'Uncategorized', tags: [], comments: 0, status: 'Trash', date: '2026-03-02', content: 'This announcement has expired.', excerpt: '', featuredImage: '', seoDescription: '' },
  ],
})

export function addPost(post) {
  postsState.list.unshift({ id: nextId++, comments: 0, content: '', excerpt: '', featuredImage: '', seoDescription: '', tags: [], ...post })
}

export function updatePost(id, changes) {
  const idx = postsState.list.findIndex(p => p.id === id)
  if (idx !== -1) postsState.list[idx] = { ...postsState.list[idx], ...changes }
}

export function trashPosts(ids) {
  postsState.list = postsState.list.map(p => ids.includes(p.id) ? { ...p, status: 'Trash' } : p)
}

export function deletePosts(ids) {
  postsState.list = postsState.list.filter(p => !ids.includes(p.id))
}
