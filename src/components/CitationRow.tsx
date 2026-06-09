import { CitationCard, type CitationCardProps } from "@/components/CitationCard";

export type CitationItem = Omit<CitationCardProps, "isHighlighted" | "onHover">;

export interface CitationRowProps {
  citations: CitationItem[];
  highlightedId?: number | null;
  onHover?: (id: number | null) => void;
}

export function CitationRow({
  citations,
  highlightedId = null,
  onHover,
}: CitationRowProps) {
  return (
    <section aria-label="Sources">
      <h3 className="mb-3 text-sm font-semibold text-slate-500">Sources</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {citations.map((citation) => (
          <CitationCard
            key={citation.id}
            {...citation}
            isHighlighted={highlightedId === citation.id}
            onHover={onHover}
          />
        ))}
      </div>
    </section>
  );
}
