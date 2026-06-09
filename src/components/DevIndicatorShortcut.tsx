"use client";

import { useEffect } from "react";
import { restoreDevIndicator } from "@/lib/restoreDevIndicator";

export function DevIndicatorShortcut() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.ctrlKey || event.key.toLowerCase() !== "u") return;

      event.preventDefault();
      void restoreDevIndicator();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return null;
}
