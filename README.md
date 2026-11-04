# WDD 430 Portfolio

A responsive portfolio built with the Next.js App Router, TypeScript, and Tailwind CSS. All page and shared UI components are Server Components.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The greeting endpoint is available at [http://localhost:3000/api/hello](http://localhost:3000/api/hello).

## Assignment components

- `Header`, `ProjectCard`, `ProjectList`, and `Footer` compose the shared portfolio layout.
- `SkillCard.tsx` displays a skill area, its description, and related technologies on the About page.

## Deployment

This project is deployed on Vercel. Confirm Deployment Protection is disabled so graders can access it without signing in.

**Vercel URL:** [https://wdd430-portfolio-nine-theta.vercel.app](https://wdd430-portfolio-nine-theta.vercel.app)







<!-- ## App Router questions -->

<!-- **What is the purpose of `app/layout.tsx`?**   -->
app/layout.tsx defines the shared root UI for routes in the App Router, including the HTML document, metadata, global styles, and components like the site header/footer. Its `children` render the active page inside that shared structure.

<!-- **Why use Server Components for these components?**   -->
Server Components are a good fit because the pages display content without browser-only state or interaction. They can render on the server, keep client-side JavaScript smaller, while joining together as reusable React components.
