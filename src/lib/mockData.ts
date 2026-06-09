export type Citation = {
  id: number;
  sourceUrl: string;
  siteName: string;
  title: string;
  faviconUrl?: string;
};

export type SearchResult = {
  query: string;
  response: string;
  citations: Citation[];
};

export const MOCK_RESPONSE: SearchResult = {
  query: "How does retrieval-augmented generation improve answer accuracy?",
  response: `Retrieval-augmented generation (RAG) improves answer accuracy by grounding model outputs in verified external documents before synthesis. Instead of relying solely on parametric memory, the system retrieves relevant passages from a knowledge base and conditions the language model on that evidence [1].

This architecture reduces hallucination because the model is explicitly shown source material at inference time. When retrieval quality is high, responses become more factual, traceable, and aligned with domain-specific constraints [2].

For enterprise search interfaces, RAG also enables citation-backed answers—users can inspect the original sources and validate claims directly, which strengthens trust in AI-generated summaries.`,
  citations: [
    {
      id: 1,
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      siteName: "arxiv.org",
      sourceUrl: "https://arxiv.org",
      faviconUrl: "https://www.google.com/s2/favicons?domain=arxiv.org&sz=32",
    },
    {
      id: 2,
      title: "Reducing Hallucination in Large Language Models with Grounded Retrieval",
      siteName: "openai.com",
      sourceUrl: "https://openai.com",
      faviconUrl: "https://www.google.com/s2/favicons?domain=openai.com&sz=32",
    },
  ],
};
