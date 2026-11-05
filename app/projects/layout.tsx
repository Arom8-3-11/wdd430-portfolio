import Link from "next/link";

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex-1">
      <section
        aria-label="Projects navigation"
        className="border-b border-slate-200 bg-emerald-50"
      >
        <nav className="mx-auto flex w-full max-w-6xl flex-wrap gap-x-6 gap-y-2 px-6 py-4 text-sm font-semibold text-emerald-950 sm:px-10">
          <Link className="underline underline-offset-4" href="/projects">
            All projects
          </Link>
          <Link
            className="underline underline-offset-4"
            href="/projects/opensource"
          >
            Open source
          </Link>
          <Link
            className="underline underline-offset-4"
            href="/projects/school"
          >
            School
          </Link>
          <Link
            className="underline underline-offset-4"
            href="/projects/settings"
          >
            Settings
          </Link>
        </nav>
      </section>
      {children}
    </div>
  );
}
