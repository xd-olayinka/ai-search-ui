"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CitationRow } from "@/components";
import type { CitationItem } from "@/components/CitationRow";
import SearchInput from "@/components/SearchInput";
import { ResponseSkeleton } from "@/components/ResponseSkeleton";
import { StreamingResponse } from "@/components/StreamingResponse";
import { BRAND_NAME, TAGLINE } from "@/lib/constants";

type Screen = "void" | "result";

const SOURCES_BLOCK_REGEX = /<sources>([\s\S]*?)<\/sources>/;

function parseSourcesFromResponse(text: string): {
  content: string;
  citations: CitationItem[];
} {
  const match = text.match(SOURCES_BLOCK_REGEX);
  if (!match) {
    return { content: text.trim(), citations: [] };
  }

  let citations: CitationItem[] = [];
  try {
    citations = JSON.parse(match[1]) as CitationItem[];
  } catch {
    citations = [];
  }

  const content = text.replace(SOURCES_BLOCK_REGEX, "").trim();
  return { content, citations };
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [citations, setCitations] = useState<CitationItem[]>([]);
  const [activeCitation, setActiveCitation] = useState<number | null>(null);
  const [screen, setScreen] = useState<Screen>("void");

  const handleSearch = useCallback(async (searchQuery: string) => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setQuery(trimmed);
    setScreen("result");
    setIsLoading(true);
    setIsStreaming(false);
    setResponse("");
    setCitations([]);
    setActiveCitation(null);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Search request failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      let receivedFirstChunk = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        if (!chunk) continue;

        if (!receivedFirstChunk) {
          receivedFirstChunk = true;
          setIsStreaming(true);
        }

        accumulated += chunk;
        setResponse(accumulated);
      }

      const { content, citations: parsedCitations } =
        parseSourcesFromResponse(accumulated);

      setResponse(content);
      setCitations(parsedCitations);
    } catch {
      setResponse("Something went wrong while fetching the response. Please try again.");
      setCitations([]);
    } finally {
      setIsStreaming(false);
      setIsLoading(false);
    }
  }, []);

  return (
    <AnimatePresence mode="wait">
      {screen === "void" ? (
        <motion.div
          key="void"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="flex min-h-screen flex-col items-center justify-center bg-slate-50"
        >
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-ocean-950">{BRAND_NAME}</h1>
            <p className="mt-2 text-slate-500">{TAGLINE}</p>
          </div>
          <div className="w-full px-4">
            <SearchInput onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="result"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mx-auto max-w-3xl px-4 pb-32 pt-8">
            <h2 className="mb-6 text-2xl font-semibold text-ocean-950">{query}</h2>

            {citations.length > 0 && (
              <CitationRow
                citations={citations}
                highlightedId={activeCitation}
                onHover={setActiveCitation}
              />
            )}

            {citations.length > 0 && (
              <div className="my-6 border-t border-slate-200" />
            )}

            {isLoading && !response && <ResponseSkeleton />}

            {response.length > 0 && (
              <StreamingResponse
                content={response}
                isStreaming={isStreaming}
                activeCitation={activeCitation}
                onCitationHover={setActiveCitation}
              />
            )}
          </div>

          <SearchInput
            onSearch={handleSearch}
            isSticky
            isLoading={isLoading}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
