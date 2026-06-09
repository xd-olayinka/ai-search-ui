import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#0F172A",
          900: "#1E293B",
          800: "#334155",
        },
        cyan: {
          500: "#06B6D4",
          400: "#22D3EE",
        },
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          400: "#94A3B8",
          500: "#64748B",
        },
      },
    },
  },
};

export default config;
