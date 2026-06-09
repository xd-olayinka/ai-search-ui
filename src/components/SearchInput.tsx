"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PLACEHOLDER_QUERIES } from "@/lib/constants";
import { cn } from "@/lib/cn";

export interface SearchInputProps {
  onSearch: (query: string) => void;
  isSticky?: boolean;
  isLoading?: boolean;
}

function SearchField({
  value,
  onChange,
  onSubmit,
  isSticky,
  isLoading,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isSticky: boolean;
  isLoading: boolean;
  placeholder: string;
}) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && value.trim() && !isLoading) {
      onSubmit();
    }
  };

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-lg transition-shadow",
        "focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20",
        isSticky ? "h-11" : "h-14",
      )}
    >
      <svg
        className="h-5 w-5 shrink-0 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
        />
      </svg>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={isLoading}
        className="min-w-0 flex-1 bg-transparent text-ocean-950 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
        aria-label="Search query"
      />

      {isLoading ? (
        <span
          className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent"
          aria-label="Searching"
        />
      ) : (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!value.trim()}
          className="shrink-0 rounded-xl bg-ocean-950 px-4 py-2 text-sm font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          Send
        </button>
      )}
    </div>
  );
}

export default function SearchInput({
  onSearch,
  isSticky = false,
  isLoading = false,
}: SearchInputProps) {
  const [value, setValue] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPlaceholderIndex((current) => (current + 1) % PLACEHOLDER_QUERIES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSearch(trimmed);
  };

  const placeholder = PLACEHOLDER_QUERIES[placeholderIndex];

  if (isSticky) {
    return (
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 36 }}
        className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white/90 backdrop-blur"
      >
        <div className="mx-auto max-w-3xl px-4 py-3">
          <SearchField
            value={value}
            onChange={setValue}
            onSubmit={handleSubmit}
            isSticky
            isLoading={isLoading}
            placeholder={placeholder}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <SearchField
        value={value}
        onChange={setValue}
        onSubmit={handleSubmit}
        isSticky={false}
        isLoading={isLoading}
        placeholder={placeholder}
      />
    </div>
  );
}
