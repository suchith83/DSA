# DSA Course

A custom DSA teaching site — Vite + React + TypeScript + MDX. Built to teach working software engineers who learned DSA in college but never practiced it. Inspired by [labuladong.online](https://labuladong.online/).

## What's in Sprint 1 (this version)

- 5 lessons in the **Foundations** chapter: computers, programming history, software, why DSA matters, and the array.
- Interactive `<ArrayViz>` — click insert/delete/get and watch memory shift.
- `<CodeBlock>` with **Python/Java toggle** — preference persists across the site.
- `<RunnablePython>` — edit and run Python in the browser via Pyodide. First run downloads (~6MB), then cached.
- Dark/light theme toggle, persisted.
- Right-side "On this page" auto-TOC.
- Mobile responsive.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

## Build

```bash
npm run build
npm run preview   # serve the production build locally
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel              # follow prompts
vercel --prod
```

The `vercel.json` already configures SPA rewrites so deep links like `/learn/foundations/05-the-array` work after refresh.

## How to add a new lesson

1. Create a new `.mdx` file under `src/content/<chapter>/`. Use a numeric prefix to control ordering, e.g. `06-binary-search.mdx`.
2. Frontmatter at the top:

   ```mdx
   ---
   title: Binary search
   slug: foundations/06-binary-search
   chapter: foundations
   order: 6
   ---

   # Binary search

   Your prose here…
   ```

3. If the chapter is new, register it in [`src/lib/curriculum.ts`](src/lib/curriculum.ts):
   - Add to `CHAPTER_ORDER` (controls sidebar order)
   - Optionally add to `CHAPTER_TITLES` and `CHAPTER_DESCRIPTIONS`

4. Restart `npm run dev`. The lesson appears in the sidebar automatically.

## How to add a new visualization

1. Create `src/visualizations/MyViz.tsx`. Pattern to follow: state + Framer Motion `AnimatePresence` + control buttons. Look at [`src/visualizations/ArrayViz.tsx`](src/visualizations/ArrayViz.tsx) as a template.
2. Register it as a global MDX component in [`src/lib/mdxComponents.tsx`](src/lib/mdxComponents.tsx) so lessons can use `<MyViz />` without imports.
3. Drop `<MyViz />` into any `.mdx` lesson.

## How to add a code block with both languages

In MDX:

```mdx
<CodeBlock
  python={`def hello():
    print("hi")`}
  java={`public static void hello() {
    System.out.println("hi");
}`}
/>
```

Or for a runnable Python sandbox:

```mdx
<RunnablePython
  python={`print("hello")`}
  java={`System.out.println("hello");`}  // optional, display only
/>
```

A single fenced ` ```python ` block also works for one-off snippets.

## Tech stack

- [Vite](https://vitejs.dev/) — build tool
- [React 18](https://react.dev/) + TypeScript
- [React Router v6](https://reactrouter.com/) — client-side routing
- [MDX](https://mdxjs.com/) — Markdown with React components
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Shiki](https://shiki.style/) — syntax highlighting (the same engine VS Code uses)
- [Pyodide](https://pyodide.org/) — Python in the browser via WebAssembly
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) — the VS Code editor as a React component
- [Framer Motion](https://www.framer.com/motion/) — animations for visualizations

## Project layout

```
src/
  components/      DocsLayout, Sidebar, TableOfContents, CodeBlock, RunnablePython, …
  visualizations/  ArrayViz (Sprint 1). Add new vizs here.
  content/         .mdx lessons, organized by chapter folder.
  lib/             curriculum manifest, theme hook, pyodide loader, highlighter, MDX components map
  pages/           Landing, LearnIndex, LessonPage
  styles/          index.css (Tailwind + prose styles)
  App.tsx, main.tsx
```

## What's next (future sprints)

- Sprint 2: Arrays + Linked Lists chapter (incl. `<LinkedListViz>`).
- Sprint 3: Stacks, Queues, Recursion (incl. `<CallStackViz>` for recursion).
- Sprint 4: Trees + traversals.
- Sprint 5: Sorting + Searching.
- Sprint 6: Graphs.
- Sprint 7: Whiteboard page (for free-form sketches during lectures), presenter mode.
- Sprint 8: Auth (Google + GitHub) + progress sync via Supabase.
