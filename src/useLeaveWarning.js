import { useEffect } from "react";

// While `busy`, the browser asks before the page is closed or reloaded. A
// timed paper lives only on the page, so one stray swipe would lose it.
export function useLeaveWarning(busy) {
  useEffect(() => {
    if (!busy) return undefined;
    const ask = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [busy]);
}
