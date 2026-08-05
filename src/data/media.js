import { reactive } from 'vue'

let nextId = 9

export const mediaState = reactive({
  list: [
    { id: 1, name: 'hero-banner.jpg', type: 'image', size: '1.2 MB', date: '2026-07-01', color: '#2271b1' },
    { id: 2, name: 'team-photo.png', type: 'image', size: '340 KB', date: '2026-07-18', color: '#00a32a' },
    { id: 3, name: 'welcome-guide.pdf', type: 'document', size: '820 KB', date: '2026-07-18', color: '#d63638' },
    { id: 4, name: 'summer-sale-banner.png', type: 'image', size: '210 KB', date: '2026-07-22', color: '#996800' },
    { id: 5, name: 'site-logo.svg', type: 'image', size: '18 KB', date: '2026-07-25', color: '#8c39d6' },
    { id: 6, name: 'brand-guidelines.docx', type: 'document', size: '95 KB', date: '2026-07-10', color: '#2271b1' },
    { id: 7, name: 'gallery-photo-3.png', type: 'image', size: '410 KB', date: '2026-06-28', color: '#00a32a' },
    { id: 8, name: 'meeting-notes.txt', type: 'document', size: '4 KB', date: '2026-06-20', color: '#787c82' },
  ],
})

export function addMedia(item) {
  mediaState.list.unshift({ id: nextId++, ...item })
}

export function deleteMedia(ids) {
  mediaState.list = mediaState.list.filter(m => !ids.includes(m.id))
}
