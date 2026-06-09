function clearNextStorage(storage: Storage) {
  const keys: string[] = [];

  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (
      key &&
      (key.startsWith("__NEXT") ||
        key.includes("DISMISS") ||
        key.includes("devtools"))
    ) {
      keys.push(key);
    }
  }

  keys.forEach((key) => storage.removeItem(key));
}

export async function restoreDevIndicator() {
  if (process.env.NODE_ENV !== "development") return;

  clearNextStorage(localStorage);
  clearNextStorage(sessionStorage);

  await Promise.allSettled([
    fetch("/api/dev/reset-indicator", { method: "POST" }),
    fetch("/__nextjs_devtools_config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ disableDevIndicator: false }),
    }),
  ]);

  window.location.reload();
}
