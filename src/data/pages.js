import { reactive } from 'vue'

let nextId = 6

export const pagesState = reactive({
  list: [
    { id: 1, title: 'Home', author: 'Yazan Khayal', status: 'Published', date: '2026-05-01', content: 'Welcome to the site.', excerpt: '', featuredImage: '', parent: '', template: 'Default', order: 0, seoDescription: '' },
    { id: 2, title: 'About', author: 'Yazan Khayal', status: 'Published', date: '2026-05-01', content: 'A little about us.', excerpt: '', featuredImage: '', parent: '', template: 'Default', order: 1, seoDescription: '' },
    { id: 3, title: 'Contact', author: 'Yazan Khayal', status: 'Published', date: '2026-05-03', content: 'Get in touch with the team.', excerpt: '', featuredImage: '', parent: '', template: 'Default', order: 2, seoDescription: '' },
    { id: 4, title: 'Privacy Policy', author: 'Yazan Khayal', status: 'Published', date: '2026-05-04', content: 'Our privacy policy.', excerpt: '', featuredImage: '', parent: '', template: 'Full Width', order: 3, seoDescription: '' },
    { id: 5, title: 'Careers (coming soon)', author: 'Yazan Khayal', status: 'Draft', date: '2026-07-20', content: 'Open roles will be listed here soon.', excerpt: '', featuredImage: '', parent: '', template: 'Default', order: 4, seoDescription: '' },
  ],
})

export function addPage(page) {
  pagesState.list.unshift({ id: nextId++, content: '', excerpt: '', featuredImage: '', parent: '', template: 'Default', order: 0, seoDescription: '', ...page })
}

export function updatePage(id, changes) {
  const idx = pagesState.list.findIndex(p => p.id === id)
  if (idx !== -1) pagesState.list[idx] = { ...pagesState.list[idx], ...changes }
}

export function trashPages(ids) {
  pagesState.list = pagesState.list.map(p => ids.includes(p.id) ? { ...p, status: 'Trash' } : p)
}

export function deletePages(ids) {
  pagesState.list = pagesState.list.filter(p => !ids.includes(p.id))
}
