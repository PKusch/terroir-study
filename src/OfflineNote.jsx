import { useEffect, useState } from "react";

// A quiet line at the top when the connection drops, so it is clear the app
// is still working from its saved copy.
export const OfflineNote = () => {
  const [offline, setOffline] = useState(() => typeof navigator !== "undefined" && navigator.onLine === false);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  if (!offline) return null;
  return (
    <div role="status" style={{ background: "#2a2418", borderBottom: "1px solid #C4A96255", color: "#D5D0C4", fontSize: "12px", textAlign: "center", padding: "6px 12px" }}>
      You're offline. Everything still works from the saved copy; your progress is kept as usual.
    </div>
  );
};
