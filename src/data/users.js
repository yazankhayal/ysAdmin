import { reactive } from 'vue'

let nextId = 7

export const usersState = reactive({
  list: [
    { id: 1, name: 'Yazan Khayal', username: 'yazan', email: 'yazan.khayal@gmail.com', role: 'Administrator', posts: 24 },
    { id: 2, name: 'Sarah Bennett', username: 'sarahb', email: 'sarah.bennett@example.com', role: 'Editor', posts: 12 },
    { id: 3, name: 'Marcus Lee', username: 'marcusl', email: 'marcus.lee@example.com', role: 'Author', posts: 8 },
    { id: 4, name: 'Fatima Noor', username: 'fnoor', email: 'fatima.noor@example.com', role: 'Contributor', posts: 3 },
    { id: 5, name: 'James Whitfield', username: 'jwhitfield', email: 'james.w@example.com', role: 'Subscriber', posts: 0 },
    { id: 6, name: 'Olivia Chen', username: 'ochen', email: 'olivia.chen@example.com', role: 'Editor', posts: 19 },
  ],
})

export function addUser(user) {
  usersState.list.unshift({ id: nextId++, posts: 0, ...user })
}

export function updateUser(id, changes) {
  const idx = usersState.list.findIndex(u => u.id === id)
  if (idx !== -1) usersState.list[idx] = { ...usersState.list[idx], ...changes }
}

export function deleteUsers(ids) {
  usersState.list = usersState.list.filter(u => !ids.includes(u.id))
}
