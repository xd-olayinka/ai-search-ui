"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CitationRow } from "@/components";
import SearchInput from "@/components/SearchInput";
import { StreamingResponse } from "@/components/StreamingResponse";
import { MOCK_RESPONSE, type SearchResult } from "@/lib/mockData";

type Phase = "void" | "searching" | "streaming" | "complete";

export function SearchExperience() {
  const [phase, setPhase] = useState<Phase>("void");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [activeCitation, setActiveCitation] = useState<number | null>(null);
  const [streamedContent, setStreamedContent] = useState("");

  const isActive = phase !== "void";

  const handleSearch = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed || phase === "searching") return;

      setPhase("searching");
      setResult(null);
      setActiveCitation(null);
      setStreamedContent("");

      window.setTimeout(() => {
        setResult({ ...MOCK_RESPONSE, query: trimmed });
        setPhase("streaming");
      }, 700);
    },
    [phase],
  );

  useEffect(() => {
    if (phase !== "streaming" || !result) {
      if (phase === "complete" && result) {
        setStreamedContent(result.response);
      }
      return;
    }

    setStreamedContent("");
    let index = 0;
    const fullText = result.response;

    const interval = window.setInterval(() => {
      index += 2;
      setStreamedContent(fullText.slice(0, index));

      if (index >= fullText.length) {
        window.clearInterval(interval);
        setPhase("complete");
      }
    }, 18);

    return () => window.clearInterval(interval);
  }, [phase, result]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <AnimatePresence mode="wait">
        {!isActive && (
          <motion.header
            key="hero"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="px-6 pt-20 text-center"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Enterprise Intelligence
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ocean-950 md:text-4xl">
              Search with clarity and proof
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base text-slate-500">
              Refine complex information into clear, citation-backed answers you
              can verify instantly.
            </p>
          </motion.header>
        )}
      </AnimatePresence>

      {!isActive && (
        <div className="flex flex-1 flex-col items-center justify-center px-4 pb-24">
          <SearchInput onSearch={handleSearch} />
        </div>
      )}

      {isActive && (
        <>
          <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-6 md:px-6">
            <AnimatePresence mode="wait">
              {phase === "searching" && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-500" />
                  Retrieving sources and synthesizing an answer…
                </motion.div>
              )}

              {result && (phase === "streaming" || phase === "complete") && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Your question
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-ocean-950">
                      {result.query}
                    </h2>
                  </div>

                  <StreamingResponse
                    content={streamedContent}
                    isStreaming={phase === "streaming"}
                    activeCitation={activeCitation}
                    onCitationHover={setActiveCitation}
                  />

                  <CitationRow
                    citations={result.citations}
                    highlightedId={activeCitation}
                    onHover={setActiveCitation}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <SearchInput
            onSearch={handleSearch}
            isSticky
            isLoading={phase === "searching"}
          />
        </>
      )}
    </div>
  );
}
