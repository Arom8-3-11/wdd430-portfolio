"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProjectSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentQuery = searchParams.get("query") ?? "";
  const [term, setTerm] = useState(currentQuery);

  useEffect(() => {
    if (term === currentQuery) return;

    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const query = term.trim().slice(0, 100);

      if (query) {
        params.set("query", query);
      } else {
        params.delete("query");
      }

      params.set("page", "1");
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [currentQuery, pathname, router, searchParams, term]);

  return (
    <div className="mb-6">
      <label
        htmlFor="project-search"
        className="mb-2 block text-sm font-semibold text-slate-900"
      >
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Search by title, description, or technology"
        className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-950 outline-none placeholder:text-slate-500 focus-visible:border-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-800 sm:max-w-xl"
      />
    </div>
  );
}
