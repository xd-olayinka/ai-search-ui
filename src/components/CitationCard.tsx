"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export interface CitationCardProps {
  id: number;
  sourceUrl: string;
  siteName: string;
  title: string;
  faviconUrl?: string;
  isHighlighted?: boolean;
  onHover?: (id: number | null) => void;
}

function GlobeIcon() {
  return (
    <svg
      className="h-4 w-4 text-slate-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9 9 0 100-18 9 9 0 000 18z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.6 9h16.8M3.6 15h16.8M12 3c-2.2 2.4-3.3 5.6-3.3 9s1.1 6.6 3.3 9c2.2-2.4 3.3-5.6 3.3-9s-1.1-6.6-3.3-9z"
      />
    </svg>
  );
}

export function CitationCard({
  id,
  sourceUrl,
  siteName,
  title,
  faviconUrl,
  isHighlighted = false,
  onHover,
}: CitationCardProps) {
  const [faviconError, setFaviconError] = useState(false);
  const showGlobe = !faviconUrl || faviconError;

  return (
    <a
      href={sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      id={`citation-${id}`}
      onMouseEnter={() => onHover?.(id)}
      onMouseLeave={() => onHover?.(null)}
      className={cn(
        "relative block w-[220px] shrink-0 rounded-xl border border-slate-200 bg-white p-3 transition-all duration-200",
        "hover:border-cyan-500 hover:shadow-md hover:shadow-cyan-500/10",
        isHighlighted && "border-cyan-500 shadow-md shadow-cyan-500/10",
      )}
    >
      <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-ocean-950 text-xs text-white">
        {id}
      </span>

      <div className="flex items-center gap-2 pr-6">
        {showGlobe ? (
          <GlobeIcon />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={faviconUrl}
            alt=""
            width={16}
            height={16}
            className="h-4 w-4 rounded-sm"
            onError={() => setFaviconError(true)}
          />
        )}
        <span className="truncate text-xs text-slate-500">{siteName}</span>
      </div>

      <p className="mt-1 line-clamp-2 text-sm font-medium text-ocean-950">
        {title}
      </p>
    </a>
  );
}
