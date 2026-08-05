import { reactive } from 'vue'

export const commentsState = reactive({
  list: [
    { id: 1, author: 'A YS Commenter', email: 'hello@yazan-khayal.com', content: 'Hi, this is a comment. To get started with moderating, editing, and deleting comments...', inResponseTo: 'Hello world!', status: 'Approved', date: '2026-07-01' },
    { id: 2, author: 'Sarah Bennett', email: 'sarah.bennett@example.com', content: 'Great write-up on the query optimization — the half-open range trick saved us too.', inResponseTo: 'How we cut Product Locator query time from 15s to 1s', status: 'Approved', date: '2026-07-23' },
    { id: 3, author: 'Marcus Lee', email: 'marcus.lee@example.com', content: 'Any plans to cover the fail2ban filter changes in more detail?', inResponseTo: 'VPS optimization checklist for small Laravel fleets', status: 'Pending', date: '2026-07-28' },
    { id: 4, author: 'spammer123', email: 'no-reply@spam.example', content: 'Check out my amazing offer!! Click here for free stuff!!!', inResponseTo: 'Hello world!', status: 'Spam', date: '2026-07-29' },
    { id: 5, author: 'Olivia Chen', email: 'olivia.chen@example.com', content: 'Following up on the release notes — is the webhook listener endpoint documented anywhere?', inResponseTo: 'Product Descriptions module — release notes', status: 'Pending', date: '2026-07-29' },
  ],
})

export function updateCommentStatus(id, status) {
  const idx = commentsState.list.findIndex(c => c.id === id)
  if (idx !== -1) commentsState.list[idx].status = status
}

export function deleteComments(ids) {
  commentsState.list = commentsState.list.filter(c => !ids.includes(c.id))
}
