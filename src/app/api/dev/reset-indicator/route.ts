import { existsSync } from "fs";
import { mkdir, readFile, writeFile } from "fs/promises";
import { join } from "path";

export async function POST() {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }

  try {
    const { devIndicatorServerState } = await import(
      "next/dist/server/dev/dev-indicator-server-state"
    );
    devIndicatorServerState.disabledUntil = 0;
  } catch {
    // Server module may change between Next.js versions.
  }

  const configPath = join(
    process.cwd(),
    ".next",
    "cache",
    "next-devtools-config.json",
  );

  await mkdir(join(process.cwd(), ".next", "cache"), { recursive: true });

  let config: Record<string, unknown> = {};
  if (existsSync(configPath)) {
    try {
      config = JSON.parse(await readFile(configPath, "utf8")) as Record<
        string,
        unknown
      >;
    } catch {
      config = {};
    }
  }

  await writeFile(
    configPath,
    JSON.stringify({ ...config, disableDevIndicator: false }, null, 2),
  );

  return Response.json({ ok: true });
}
