import { useState } from "react";

// Work in progress that survives a trip to another tab of the app. It is held
// in memory only, so closing or reloading the page clears it.
const drafts = new Map();

export function useDraft(name, start) {
  const [value, setValue] = useState(() => {
    if (!drafts.has(name)) drafts.set(name, typeof start === "function" ? start() : start);
    return drafts.get(name);
  });
  const set = (next) => {
    const now = typeof next === "function" ? next(drafts.get(name)) : next;
    drafts.set(name, now);
    setValue(() => now);
  };
  return [value, set];
}
