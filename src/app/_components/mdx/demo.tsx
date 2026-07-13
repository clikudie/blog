"use client";

import { useState } from "react";

// Example interactive component. Because it's a client component ("use client"),
// it runs in the browser and works fine with static export / GitHub Pages.
// Copy this pattern for playgrounds, visualizations, editors, etc.
export function Demo({ label = "Count" }: { label?: string }) {
  const [count, setCount] = useState(0);

  return (
    <div className="not-prose my-8 rounded-lg border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="h-9 w-9 rounded-md border border-neutral-300 text-lg font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          aria-label="decrement"
        >
          −
        </button>
        <span className="min-w-[8ch] text-center font-mono text-lg tabular-nums">
          {label}: {count}
        </span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="h-9 w-9 rounded-md border border-neutral-300 text-lg font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          aria-label="increment"
        >
          +
        </button>
      </div>
    </div>
  );
}
