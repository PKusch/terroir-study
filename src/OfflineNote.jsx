import { useEffect, useState } from "react";
import { UPDATE_EVENT } from "./offline.js";

// A quiet line at the top when the connection drops, so it is clear the app
// is still working from its saved copy; and an offer to reload when a newer
// version of the app has arrived.
export const OfflineNote = () => {
  const [offline, setOffline] = useState(() => typeof navigator !== "undefined" && navigator.onLine === false);
  const [updated, setUpdated] = useState(false);
  useEffect(() => {
    const flag = () => setUpdated(true);
    window.addEventListener(UPDATE_EVENT, flag);
    return () => window.removeEventListener(UPDATE_EVENT, flag);
  }, []);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  if (updated) return (
    <div role="status" style={{ background: "#2a2418", borderBottom: "1px solid #C4A96255", color: "#D5D0C4", fontSize: "12px", textAlign: "center", padding: "6px 12px" }}>
      A newer version of the app is ready.{" "}
      <button onClick={() => window.location.reload()} style={{ background: "none", border: "1px solid #C4A962", color: "#C4A962", borderRadius: "4px", padding: "1px 8px", fontSize: "12px", cursor: "pointer" }}>Reload</button>
    </div>
  );
  if (!offline) return null;
  return (
    <div role="status" style={{ background: "#2a2418", borderBottom: "1px solid #C4A96255", color: "#D5D0C4", fontSize: "12px", textAlign: "center", padding: "6px 12px" }}>
      You're offline. Everything still works from the saved copy; your progress is kept as usual.
    </div>
  );
};
