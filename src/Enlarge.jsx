import { useEffect, useRef, useState } from "react";

// On a phone a wide diagram shrinks to fit, and its lettering with it. When
// any of it would be hard to read, this adds a button that opens the picture
// as it stands, big enough to read, in a window you can slide around.
const READABLE = 9; // px, as drawn on the screen
const TARGET = 13;

const smallest = (svg) => {
  const sizes = [...svg.querySelectorAll("text")].filter((t) => t.textContent.trim()).map((t) => {
    const m = t.getScreenCTM();
    return m ? parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b) : Infinity;
  });
  return Math.min(Infinity, ...sizes);
};

export const Enlarge = ({ title, children }) => {
  const box = useRef(null);
  const dialog = useRef(null);
  const slide = useRef(null);
  const [small, setSmall] = useState(false);
  const [slides, setSlides] = useState(false);

  const pictures = () => [...(box.current?.querySelectorAll("svg") ?? [])].filter((s) => s.getBoundingClientRect().width > 0);

  // A choice in the diagram can change its lettering, so look after each draw.
  useEffect(() => {
    const look = () => setSmall(pictures().some((s) => smallest(s) < READABLE));
    look();
    window.addEventListener("resize", look);
    return () => window.removeEventListener("resize", look);
  });

  const open = () => {
    slide.current.replaceChildren(...pictures().map((svg) => {
      const copy = svg.cloneNode(true);
      const grow = Math.min(4, Math.max(1, TARGET / smallest(svg)));
      copy.style.cssText = `display:block;flex:none;max-width:none;max-height:none;height:auto;width:${Math.round(svg.getBoundingClientRect().width * grow)}px`;
      // The copy is a picture only: its parts are not buttons.
      for (const part of copy.querySelectorAll("[tabindex]")) { part.removeAttribute("tabindex"); part.removeAttribute("role"); part.style.cursor = "default"; }
      return copy;
    }));
    dialog.current.showModal();
    setSlides(slide.current.scrollWidth > slide.current.clientWidth + 1);
  };

  const button = { background: "none", border: "1px solid #C4A962", color: "#C4A962", borderRadius: "6px", padding: "6px 14px", fontSize: "12px", cursor: "pointer" };
  return (
    <>
      <div ref={box}>{children}</div>
      {small && <button onClick={open} style={{ ...button, marginTop: "8px" }}>Enlarge the picture</button>}
      <dialog ref={dialog} aria-label={`${title}, enlarged`} style={{ margin: "auto", background: "#141212", color: "#E8E4D9", border: "1px solid #3a3530", borderRadius: "10px", padding: "12px", width: "96vw", maxWidth: "96vw", maxHeight: "92vh", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
          <span style={{ fontSize: "12px", color: "#B8B0A0" }}>{slides ? "Slide sideways to see all of it." : ""}</span>
          <button onClick={() => dialog.current.close()} style={{ ...button, minHeight: "36px" }}>Close</button>
        </div>
        <div ref={slide} tabIndex={0} role="group" aria-label="The picture" style={{ overflow: "auto", maxHeight: "76vh", display: "flex", flexDirection: "column", gap: "12px" }} />
      </dialog>
    </>
  );
};
