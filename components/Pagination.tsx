"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

export default function Pagination({
  totalPages,
  currentPage,
}: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function createPageURL(pageNumber: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(pageNumber));
    return `${pathname}?${params.toString()}`;
  }

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Project pagination"
      className="mt-8 flex items-center justify-center gap-6"
    >
      {currentPage > 1 ? (
        <Link
          href={createPageURL(currentPage - 1)}
          className="font-semibold text-emerald-800 underline underline-offset-4"
        >
          Previous
        </Link>
      ) : (
        <span className="text-slate-500">Previous</span>
      )}
      <span aria-current="page" className="text-sm text-slate-700">
        Page {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link
          href={createPageURL(currentPage + 1)}
          className="font-semibold text-emerald-800 underline underline-offset-4"
        >
          Next
        </Link>
      ) : (
        <span className="text-slate-500">Next</span>
      )}
    </nav>
  );
}
