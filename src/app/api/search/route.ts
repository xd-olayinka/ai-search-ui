import { MOCK_RESPONSE } from "@/lib/mockData";

export async function POST(request: Request) {
  const body = (await request.json()) as { query?: string };

  if (!body.query?.trim()) {
    return new Response("Query is required", { status: 400 });
  }

  const citations = MOCK_RESPONSE.citations;
  const fullText = `${MOCK_RESPONSE.response}<sources>${JSON.stringify(citations)}</sources>`;

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (let index = 0; index < fullText.length; index += 4) {
        controller.enqueue(encoder.encode(fullText.slice(index, index + 4)));
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
