# Yazan Khayal — Admin Dashboard (Vue 3 + Vite + Tailwind, Design Only)

An admin dashboard UI, built with Vue 3, Vite, and Tailwind CSS, branded
for Yazan Khayal (YS). **Design/front-end only** — no
backend, no database, no real auth. All data lives in memory and resets
on refresh.

## ⚠️ First step: add your logo

Drop your downloaded logo image into:

```
public/logo.png
```

That's it — the Login page, Forgot Password page, browser favicon, and
the small brand mark in the top admin bar all read from that one file
automatically. If `logo.png` is missing, everything gracefully falls
back to a generated "YK" monogram badge (see `src/components/BrandMark.vue`)
so nothing looks broken in the meantime.

The monogram badge's colors are tied to the live Admin Color Scheme
(Profile → Personal Options), so it automatically matches whichever
scheme is active.

## Pages

- **Login** (`/login`) / **Forgot Password** (`/forgot-password`)
- **Dashboard** (`/dashboard`) — stat cards, widgets
- **Posts** (`/posts`) — list, full add/edit page editor (content,
  excerpt, SEO description, featured image, categories, tags, publish box)
- **Categories** (`/categories`) / **Tags** (`/tags`) — classic taxonomy-screen style
  screens with add-new form + list table
- **Pages** (`/pages`) — list, full add/edit page editor (Page Attributes:
  parent/template/order)
- **Media** (`/media`) — grid library with details drawer, simulated upload
- **Comments** (`/comments`) — moderation queue (approve/spam/trash/reply)
- **Appearance** (`/appearance`) — theme grid with Activate
- **Plugins** (`/plugins`) — activate/deactivate list
- **Users** (`/users`) — full CRUD, add/edit as real pages (not modals)
- **Profile** (`/profile`) — your own account + live Admin Color Scheme picker
- **Settings** (`/settings`) — General tab functional, others are placeholders
- **Tools** (`/tools`) — Site Health snapshot, Import/Export mockups

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Project structure

```
public/
  logo.png              ← put your logo here (see above)
src/
  components/
    TopBar.vue           Admin bar (top, dark)
    SideBar.vue           Left nav menu (submenus, collapse, mobile drawer)
    BrandMark.vue          "YK" monogram fallback badge
    ContentEditor.vue      Lightweight markdown-style content editor
    FeaturedImageBox.vue   Featured image picker (placeholder swatches)
    PublishBox.vue         Shared publish/status box for Posts & Pages
  layouts/
    AdminLayout.vue        Wraps TopBar + SideBar + page content
  views/                   One file per screen (see Pages above)
  store/
    auth.js                In-memory auth state (session-only)
    ui.js                  Sidebar collapse / mobile menu state
    colorScheme.js          Admin Color Scheme (persisted, applies via CSS vars)
  data/
    users.js, posts.js, pages.js, media.js, comments.js,
    categories.js, tags.js, themes.js, plugins.js
                            Mock datasets + CRUD helpers for each screen
  router/
    index.js                Routes + auth guard
```

## Next steps (when ready to go beyond design)

- Swap the files in `src/data/` and `src/store/auth.js` for real API calls
  (Laravel + Sanctum, Inertia, or a REST/JSON endpoint).
- The content editor is a lightweight markdown-style formatter, not a full
  WYSIWYG/block editor — worth scoping separately if you need real rich text.
