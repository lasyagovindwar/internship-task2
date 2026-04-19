# 📄 Internship Task 2 — Nunjucks + Vite

> Recreating the Internship Task Document using a **templating engine** and **bundler**, as required by Task 2.

---

## 🛠️ Technology Choices

| Category | Choice | Why |
|---|---|---|
| **Templating Engine** | [Nunjucks](https://mozilla.github.io/nunjucks/) | Jinja2-inspired, supports inheritance, partials, loops, and conditionals — ideal for structured documents |
| **Bundler / Task Runner** | [Vite](https://vitejs.dev/) | Lightning-fast HMR, zero-config CSS/JS bundling, and a clean `dist/` output |

---

## 📁 Folder Structure

```
internship-task2/
├── src/
│   ├── templates/              ← Nunjucks templates
│   │   ├── base.njk            ← Master layout (navbar, footer)
│   │   ├── index.njk           ← Main page (extends base)
│   │   └── partials/           ← Reusable section templates
│   │       ├── hero.njk
│   │       ├── tech-stack.njk
│   │       ├── requirements.njk
│   │       ├── deliverables.njk
│   │       ├── evaluation.njk
│   │       ├── timeline.njk
│   │       └── links.njk
│   └── assets/
│       ├── css/
│       │   └── main.css        ← All styles (CSS custom properties, animations)
│       └── js/
│           └── main.js         ← Accordion, nav toggle, scroll reveal
├── dist/                       ← Compiled output (auto-generated)
├── build.js                    ← Node script: renders Nunjucks → dist/index.html
├── vite.config.js              ← Vite configuration
├── package.json
└── README.md
```

---

## ⚙️ How It Works

```
Nunjucks templates (src/templates/)
          │
          ▼  node build.js
  dist/index.html  ←── rendered HTML
          │
          ▼  vite build
  dist/  ←── bundled assets (CSS, JS hashed, optimised)
```

1. **`node build.js`** — Nunjucks reads `src/templates/index.njk` and renders it with the data object defined in `build.js`, writing the result to `dist/index.html`.
2. **`vite build`** — Vite picks up `dist/index.html` as the entry point, processes CSS and JS, and writes optimised bundles back into `dist/`.

---

## 🚀 Installation & Running

### Prerequisites
- **Node.js** ≥ 18.x  
- **npm** ≥ 9.x  

### 1. Install dependencies

```bash
npm install
```

### 2. Render templates (Nunjucks → HTML)

```bash
node build.js
```

You'll see:
```
✅  Nunjucks → dist/index.html
🎉  Template rendered successfully!
```

### 3a. Development preview (Vite dev server)

```bash
npm run dev
```

Opens `http://localhost:5173` with hot-reloading CSS/JS.  
> **Note:** Re-run `node build.js` if you change `.njk` template files.

### 3b. Production build

```bash
npm run build
```

Outputs optimised HTML + hashed assets to `dist/`.

### 4. Preview the production build

```bash
npm run preview
```

---

## 📦 NPM Scripts Reference

| Script | Command | Description |
|---|---|---|
| `render` | `node build.js` | Nunjucks → `dist/index.html` |
| `dev` | `vite` | Dev server (live CSS/JS) |
| `build` | `node build.js && vite build` | Full production build |
| `preview` | `vite preview` | Serve production `dist/` |

---

## 🔑 Key Concepts

- **Template inheritance** — `index.njk` extends `base.njk` using `{% extends %}` and `{% block content %}`.  
- **Partials** — Each page section lives in its own `.njk` file under `partials/`, included with `{% include %}`.  
- **Data separation** — All page content (text, lists, labels) lives in the `data` object in `build.js`, completely separate from markup.  
- **Loops & conditionals** — Nunjucks `{% for %}` loops render tech cards, requirement items, timeline steps, and links dynamically.

---

## 🌐 Deployment (GitHub Pages)

```bash
# After: npm run build
# Push the dist/ folder to gh-pages branch
npx gh-pages -d dist
```

Or drag-and-drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop) for instant deployment.

---

## 📸 Screenshots

> Place `desktop.png` and `mobile.png` inside `src/assets/images/` after capturing.

---

*Built with ❤️ for Internship Task 2 — Nunjucks + Vite*
