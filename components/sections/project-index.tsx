"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, projects, type Category } from "@/lib/projects";
import { StatusDot } from "@/components/status";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="mt-28">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-serif text-3xl tracking-tight">
          All projects <span className="text-muted">({projects.length})</span>
        </h3>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                filter === f ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul className="border-t border-line">
        {shown.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 transition-colors hover:bg-surface/60 sm:grid-cols-[4rem_1.4fr_1fr_8rem_1.5rem] sm:px-3"
            >
              <span className="label hidden sm:block">{p.year}</span>
              <span>
                <span className="font-medium">{p.title}</span>
                <span className="mt-0.5 block text-sm text-muted sm:hidden">{p.category}</span>
              </span>
              <span className="hidden text-sm text-muted sm:block">
                {p.category} · {p.stack.slice(0, 3).join(", ")}
              </span>
              <span className="hidden sm:block">
                <StatusDot status={p.status} />
              </span>
              <ArrowRight
                size={16}
                className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
