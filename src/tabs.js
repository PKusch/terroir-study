// ─── Tabs and links to them ──────────────────────────────────────────────────
// Each tab has an id that can go after # in the address, so a link such as
// .../terroir-study/#written opens that tab straight away.
export const TAB_IDS = ["home", "explore", "connect", "quiz", "taste", "exam", "drill", "styles", "principles", "written"];

// The tab a link asks for, or the home page when it names none we know.
// A link can also name a part of the tab after a slash, as in
// #principles/law, which opens the Wine law topic.
export function tabFromHash(hash) {
  const id = String(hash ?? "").replace(/^#/, "").split("/")[0].toLowerCase();
  return TAB_IDS.includes(id) ? id : "home";
}
// When the address names a diagram (its id starts "fig-"), scroll to it.
export function scrollToFigure() {
  if (typeof window === "undefined") return;
  const last = window.location.hash.split("/").pop();
  if (!last.startsWith("fig-")) return;
  // The diagram may still be loading: look for it for up to three seconds.
  let tries = 0;
  const look = () => {
    const el = document.getElementById(last);
    if (el) el.scrollIntoView({ block: "start" });
    else if (++tries < 30) setTimeout(look, 100);
  };
  setTimeout(look, 60);
}
export function subFromHash(hash) {
  const parts = String(hash ?? "").replace(/^#/, "").split("/");
  return parts.length > 1 ? decodeURIComponent(parts.slice(1).join("/")) : "";
}

// What the browser tab and a bookmark say on each tab.
const TAB_NAMES = {
  home: "Home", explore: "Explore", connect: "Connect", quiz: "Quiz", taste: "Taste",
  exam: "Mock exam", drill: "Map drill", styles: "Styles", principles: "Principles", written: "Written answers"
};
export function tabTitle(id) {
  const name = TAB_NAMES[id];
  return name && id !== "home" ? `${name} · Terroir Study | WSET Level 3` : "Terroir Study | WSET Level 3";
}
