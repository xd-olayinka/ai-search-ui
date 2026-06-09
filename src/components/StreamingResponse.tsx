"use client";

import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface StreamingResponseProps {
  content: string;
  isStreaming: boolean;
  activeCitation: number | null;
  onCitationHover: (id: number | null) => void;
}

const footnoteButtonClass =
  "mx-0.5 inline-flex items-center rounded border border-cyan-200 bg-cyan-50 px-1.5 py-0.5 text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-500 hover:text-white";

function FootnoteButton({
  id,
  activeCitation,
  onCitationHover,
}: {
  id: number;
  activeCitation: number | null;
  onCitationHover: (id: number | null) => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={() => onCitationHover(id)}
      onMouseLeave={() => onCitationHover(null)}
      onClick={() => {
        document
          .getElementById(`citation-${id}`)
          ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }}
      className={cn(
        footnoteButtonClass,
        activeCitation === id && "ring-2 ring-cyan-500",
      )}
      aria-label={`Citation ${id}`}
    >
      [{id}]
    </button>
  );
}

function parseInline(
  text: string,
  activeCitation: number | null,
  onCitationHover: (id: number | null) => void,
) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[\d+\])/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={key++}>{text.slice(lastIndex, match.index)}</Fragment>,
      );
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const id = Number(token.slice(1, -1));
      nodes.push(
        <FootnoteButton
          key={key++}
          id={id}
          activeCitation={activeCitation}
          onCitationHover={onCitationHover}
        />,
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>);
  }

  return nodes;
}

function renderBlocks(
  content: string,
  activeCitation: number | null,
  onCitationHover: (id: number | null) => void,
) {
  const blocks = content.split(/\n\n+/).filter((block) => block.length > 0);

  return blocks.map((block, index) => {
    const trimmed = block.trim();

    if (trimmed.startsWith("## ")) {
      return (
        <h3
          key={index}
          className="mb-2 mt-6 text-lg font-semibold text-ocean-950 first:mt-0"
        >
          {parseInline(trimmed.slice(3), activeCitation, onCitationHover)}
        </h3>
      );
    }

    return (
      <p key={index} className="mb-4 last:mb-0">
        {parseInline(trimmed, activeCitation, onCitationHover)}
      </p>
    );
  });
}

export function StreamingResponse({
  content,
  isStreaming,
  activeCitation,
  onCitationHover,
}: StreamingResponseProps) {
  return (
    <div className="min-h-[120px] text-base font-normal leading-7 text-ocean-950">
      {renderBlocks(content, activeCitation, onCitationHover)}
      {isStreaming && (
        <span className="streaming-cursor" aria-hidden />
      )}
    </div>
  );
}
