# 🛠️ Project Styleguide

## 📦 Project Overview

- **Framework & Language**: [Next.js](https://nextjs.org/) (App Router) with TypeScript & React 19
- **Structure**: Mono-repo for Web & Mobile
- **Template**: Metronic (Tailwind/React)
- **Icons**: Use SVG only (e.g. MyIcons)

---

## 🧱 Tech Stack

### 💅 Styling & UI

- [TailwindCSS](https://tailwindcss.com/) for utility-first styling
- [shadcn/ui](https://ui.shadcn.com/) as the component library base

### 🧹 Code Quality & Linting

- **Linting**: `ESLint`, `Stylelint`
- **Formatting**: `Prettier`
- **Git Commit Linting**: `@commitlint`

### ✅ Testing

- [Playwright](https://playwright.dev/) for end-to-end testing

### 🌐 Internationalization

- [i18next](https://www.i18next.com/) for multi-language support

---

## 🧩 Recommended Libraries

- `@tanstack/react-query` — data fetching & caching
- `@tanstack/react-table` — headless table logic
- `lexical`, `@lexical/react` — rich text editor (WYSIWYG)
- `dayjs` — lightweight date handling
- `nanoid` — unique ID generation
- `react-select` — advanced select components
- `@sentry/react` — error tracking
- `react-toastify` — toast notifications
- `@fullcalendar/react` — calendar UI
- `SheetJS (xlsx)` or `exceljs` — Excel processing
- `jsPDF` + `svg2pdf.js` — PDF generation

---

## 🔧 Helpful Tools

- [graphite.dev](https://graphite.dev) — improved Git workflows
- [linear.app](https://linear.app) — project & issue tracking

---

## 💡 VSCode Extensions

### 🔥 Must-Have

- **Prettier - Code Formatter**
- **Stylelint**
- **GitLens**
- **Playwright Test for VSCode**
- **Path Intellisense**

### ✨ Optional

- **GitHub Pull Requests & Issues**
- **Markdown Table Formatter**
- **Open Files in Directory**

---

## 🚀 Git Workflow

### 📂 Branch Naming

```
[TYPE]/[TICKETNUMMER]-[scope-description]
```

**Example:**

```
feat/TT-154-presence-timesheet-table-drawer-adding-task
```

> Create a new branch per feature/ticket.  
> Start branches from `master` (if your code is already merged). Otherwise, continue from your last working branch.

---

### 🔀 Pull Request Naming

```
[TICKETNUMMER]: [TYPE]([SCOPE]): [scope-description]
```

**Example:**

```
TT-150: feat(web): added months and week view to timesheet table
```

> Add the ticket number at the beginning of the title.  
> Move PRs from **Draft** to **Ready for Review** when ready.

---

### 💬 Commit Message (in VS Code)

```
[TYPE]([SCOPE]): [scope-description]

[TICKETNUMMER]
```

**Example:**

```
feat(presence): create-task-combobox-drawer

TT-154
```

---

## 📝 Notes

- Each feature (or ticket) should have its own branch.
- Delete branches on GitHub after merging into `master`, and also remove them locally.
- Keep your `master` branch updated and use it as the base for new work unless instructed otherwise.

---

## ⚙️ Current Configuration

<!-- You can update this section with configuration details or a link to a config folder -->

---

## 🧪 Local Development

To start the development server, use one of the following:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
