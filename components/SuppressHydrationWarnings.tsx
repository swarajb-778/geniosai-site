"use client";

import { useEffect } from "react";

export default function SuppressHydrationWarnings() {
  useEffect(() => {
    // Filter out hydration warnings caused by browser extensions
    const originalError = console.error;
    const originalWarn = console.warn;

    console.error = (...args: unknown[]) => {
      const message = typeof args[0] === "string" ? args[0] : "";
      if (
        message.includes("Hydration") ||
        message.includes("hydrating") ||
        message.includes("server-rendered")
      ) {
        const fullMessage = args.join(" ");
        if (
          fullMessage.includes("bis_skin_checked") ||
          fullMessage.includes("bis_register") ||
          fullMessage.includes("__processed")
        ) {
          return;
        }
      }
      originalError.apply(console, args);
    };

    console.warn = (...args: unknown[]) => {
      const message = typeof args[0] === "string" ? args[0] : "";
      // Suppress Framer Motion scroll container position warnings
      if (message.includes("non-static position")) {
        return;
      }
      originalWarn.apply(console, args);
    };

    return () => {
      console.error = originalError;
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
