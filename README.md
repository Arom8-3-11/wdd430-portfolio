# WDD 430 Portfolio

A responsive portfolio built with the Next.js App Router, TypeScript, and Tailwind CSS. Project data is stored in PostgreSQL and rendered by Server Components, with Client Components for active navigation, search, and pagination.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app includes the Home, About, Contact, and Projects routes. The greeting endpoint is available at [http://localhost:3000/api/hello](http://localhost:3000/api/hello).

## Database setup

Create a Neon Postgres database through the Vercel project Storage settings, connect it to this project, then pull the project environment variables locally:

```bash
vercel link
vercel env pull .env.local
```

Confirm `.env.local` contains `POSTGRES_URL`. Environment files are ignored by Git. Run the SQL in [`lib/projects-schema.sql`](./lib/projects-schema.sql) in the Vercel database Query editor to create and seed the `projects` table.

## Project routes and API

- `/projects` supports URL-backed search and pagination (two projects per page), while `/projects/opensource` and `/projects/school` show filtered lists within a shared projects layout.
- `/api/projects` returns all projects. Add `?type=opensource` or `?type=school` to filter by category.
- `/api/projects/1` returns one project. Invalid IDs return `400`; unknown IDs return `404`.
- Project data and search queries are handled by parameterized PostgreSQL queries in `lib/projects-db.ts`.

## Assignment components

- `Header`, `NavLinks`, `ProjectCard`, `ProjectList`, and `Footer` compose the shared portfolio UI. `NavLinks` uses `usePathname` to mark the active route.
- Open-source and school project pages stream database-backed project lists with loading skeletons.
- `SkillCard.tsx` displays a skill area, its description, and related technologies on the About page.

## Deployment

This project is deployed on Vercel. Confirm Deployment Protection is disabled so graders can access it without signing in.

**Vercel URL:** [https://wdd430-portfolio-nine-theta.vercel.app](https://wdd430-portfolio-nine-theta.vercel.app)







<!-- ## App Router questions -->

<!-- **What is the purpose of `app/layout.tsx`?**   -->
app/layout.tsx defines the shared root UI for routes in the App Router, including the HTML document, metadata, global styles, and components like the site header/footer. Its `children` render the active page inside that shared structure.

<!-- **Why use Server Components for these components?**   -->
Server Components are a good fit because the pages display content without browser-only state or interaction. They can render on the server, keep client-side JavaScript smaller, while joining together as reusable React components.
