import { useState, useEffect, lazy, Suspense } from "react";
import { tabFromHash, subFromHash, tabTitle } from "./tabs.js";
import { REGIONS, COUNTRIES, countryOf } from "./data/regions.js";
import { MAPS } from "./maps.jsx";
// Tabs that are not the first screen load only when opened, so a phone
// downloads the home page first instead of every quiz question and diagram.
const QuizMode = lazy(() => import("./QuizMode.jsx").then((m) => ({ default: m.QuizMode })));
const TastePanel = lazy(() => import("./TastePanel.jsx").then((m) => ({ default: m.TastePanel })));
const MockExam = lazy(() => import("./MockExam.jsx").then((m) => ({ default: m.MockExam })));
const MapDrill = lazy(() => import("./MapDrill.jsx").then((m) => ({ default: m.MapDrill })));
const StylesPanel = lazy(() => import("./StylesPanel.jsx").then((m) => ({ default: m.StylesPanel })));
const WrittenPractice = lazy(() => import("./WrittenPractice.jsx").then((m) => ({ default: m.WrittenPractice })));
const ExplorePanel = lazy(() => import("./ExplorePanel.jsx").then((m) => ({ default: m.ExplorePanel })));
const ConnectionChain = lazy(() => import("./ConnectionChain.jsx").then((m) => ({ default: m.ConnectionChain })));
const DetailMap = lazy(() => import("./DetailMap.jsx").then((m) => ({ default: m.DetailMap })));
const BackupPanel = lazy(() => import("./BackupPanel.jsx").then((m) => ({ default: m.BackupPanel })));
const PrintSheet = lazy(() => import("./PrintSheet.jsx").then((m) => ({ default: m.PrintSheet })));
const PrinciplesPanel = lazy(() => import("./PrinciplesPanel.jsx").then((m) => ({ default: m.PrinciplesPanel })));
import { RegionChips } from "./RegionChips.jsx";
import { WeakSpots } from "./WeakSpots.jsx";
import { HomePage } from "./HomePage.jsx";
import { OfflineNote } from "./OfflineNote.jsx";
import { buildHeat, bandFor } from "./heat.js";
import { loadProgress } from "./progress.js";
import { readable } from "./readable.js";
import { SafetyNet } from "./SafetyNet.jsx";

// ─── Main App ────────────────────────────────────────────────────────────────
export default function WsetStudyApp() {
  const [mode, setMode] = useState(() => tabFromHash(typeof window === "undefined" ? "" : window.location.hash));
  // Keep the address in step with the tab, so it can be copied as a link.
  useEffect(() => {
    const want = mode === "home" ? window.location.pathname + window.location.search : `#${mode}`;
    // A link to part of a tab (#principles/law) keeps its part.
    if (mode === "home" ? window.location.hash : tabFromHash(window.location.hash) !== mode) window.history.replaceState(null, "", want);
    document.title = tabTitle(mode);
  }, [mode]);
  // Follow the address when it changes while the app is open (a tab link
  // clicked on the page, or the browser's Back button).
  useEffect(() => {
    const follow = () => {
      setMode(tabFromHash(window.location.hash));
      openRegionFromHash();
    };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  // The region to start on: from a link such as #explore/mosel, or Bordeaux.
  const [startRegion] = useState(() => {
    const hash = typeof window === "undefined" ? "" : window.location.hash;
    const key = tabFromHash(hash) === "explore" ? subFromHash(hash) : "";
    return countryOf(key) ? key : "bordeaux";
  });
  const [country, setCountry] = useState(() => countryOf(startRegion));
  const [activeRegion, setActiveRegion] = useState(startRegion);
  // A link such as #explore/mosel opens that region's notes.
  const openRegionFromHash = () => {
    const key = subFromHash(window.location.hash);
    if (tabFromHash(window.location.hash) !== "explore" || !key) return;
    const c = countryOf(key);
    if (!c) return;
    setCountry(c);
    setActiveRegion(key);
  };
  // And the address follows the region, so any region can be bookmarked.
  useEffect(() => {
    if (mode === "explore" && window.location.hash !== `#explore/${activeRegion}`) window.history.replaceState(null, "", `#explore/${activeRegion}`);
  }, [mode, activeRegion]);
  const [quizMapClick, setQuizMapClick] = useState(null);
  // Is the current quiz question answered by clicking the map?
  const [quizMapQ, setQuizMapQ] = useState(true);
  // The right region, lit on the map once a map question has been answered.
  const [quizReveal, setQuizReveal] = useState(null);
  const [quizCountry, setQuizCountry] = useState("France");
  const [zoomed, setZoomed] = useState(false);
  // The weak-spot view on the Explore map, and a region to start the quiz on.
  const [heatOn, setHeatOn] = useState(false);
  const [quizStart, setQuizStart] = useState(null);
  const [quizFilter, setQuizFilter] = useState(null);
  useEffect(() => { if (mode !== "quiz") { setQuizStart(null); setQuizFilter(null); } }, [mode]);
  // Bumped after a restore so the panels start again from the restored progress.
  const [restored, setRestored] = useState(0);

  // In quiz mode the map follows the country of the question on screen.
  const mapCountry = mode === "quiz" ? quizCountry : country;
  const CountryMap = MAPS[mapCountry];

  const handleCountryClick = (c) => {
    if (c === country) return;
    setCountry(c);
    setActiveRegion(COUNTRIES[c][0]);
    setZoomed(false);
  };

  // From the quiz's weak-areas list straight to that region's Explore screen.
  const studyRegion = (key) => {
    const c = countryOf(key);
    if (!c) return;
    setCountry(c);
    setActiveRegion(key);
    setZoomed(false);
    setMode("explore");
    setQuizMapClick(null);
  };

  // Read fresh from the quiz record each time the Explore map is drawn.
  const showHeat = heatOn && mode === "explore";
  // The question bank is large, so it is fetched only when the weak-spot map is on.
  const [bank, setBank] = useState(null);
  useEffect(() => {
    if (showHeat && !bank) import("./data/quiz.js").then((m) => setBank(m.QUIZ_QUESTIONS));
  }, [showHeat, bank]);
  const heat = showHeat && bank ? buildHeat(bank, loadProgress(), Object.keys(REGIONS)) : null;
  // The mock exam stays mounted once opened, so a paper in progress survives
  // a trip to another tab; it is not loaded until first opened.
  const [examSeen, setExamSeen] = useState(mode === "exam");
  useEffect(() => { if (mode === "exam") setExamSeen(true); }, [mode]);
  const quizRegion = (key) => { setQuizStart(key); setMode("quiz"); };
  const quizTopic = (f) => { setQuizFilter(f); setMode("quiz"); };
  // Open a tab, or a part of one: a Principles topic, or a quiz filter.
  const openTab = (tab, sub) => {
    if (tab === "quiz" && sub) return quizTopic(sub);
    if (sub) { window.location.hash = `${tab}/${sub}`; return; }
    setMode(tab);
  };

  // Zooming in shows the region's own places; only where there are some to show.
  // These tabs are whole pages of their own, with no map above them.
  const noMap = mode === "home" || mode === "principles" || mode === "exam" || mode === "drill" || mode === "styles" || mode === "written";
  // Every region has places to zoom into (tests/places.test.mjs checks at least
  // three), so the places themselves load only with the zoomed-in map.
  const canZoom = mode !== "quiz" && !noMap && Boolean(REGIONS[activeRegion]);
  const showDetail = zoomed && canZoom;

  const quietButton = {
    background: "none", border: "1px solid #3a3530", color: "#B8B0A0",
    padding: "4px 12px", borderRadius: "4px", fontSize: "11px", cursor: "pointer",
    letterSpacing: "0.05em"
  };

  const modes = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "explore", label: "Explore", icon: "🗺️" },
    { id: "connect", label: "Connect", icon: "🔗" },
    { id: "quiz", label: "Quiz", icon: "✦" },
    { id: "taste", label: "Taste", icon: "🍷" },
    { id: "exam", label: "Mock exam", icon: "📝" },
    { id: "drill", label: "Map drill", icon: "📍" },
    { id: "styles", label: "Styles", icon: "🍾" },
    { id: "principles", label: "Principles", icon: "📚" },
    { id: "written", label: "Written", icon: "✍️" }
  ];

  // On a phone the notes start below the map and the region buttons, out of
  // sight, so picking a region in Explore or Connect scrolls down to them.
  const showNotesOnPhone = () => {
    if ((mode !== "explore" && mode !== "connect") || !window.matchMedia?.("(max-width: 520px)").matches) return;
    setTimeout(() => document.querySelector(".region-heading")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const handleRegionClick = (key) => {
    if (mode === "quiz") {
      setQuizMapClick(key);
    } else {
      setActiveRegion(key);
      showNotesOnPhone();
    }
  };

  return (
    <>
    <SafetyNet><Suspense fallback={null}><PrintSheet regionKey={activeRegion} /></Suspense></SafetyNet>
    <div className="screen" style={{
      minHeight: "100vh",
      background: "#141212",
      color: "#E8E4D9",
      fontFamily: "'Source Sans 3', -apple-system, sans-serif"
    }}>
      <OfflineNote />
      {/* ── Header ── */}
      <header style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 20px",
        borderBottom: "1px solid #2a2520"
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "22px",
            fontWeight: "600",
            letterSpacing: "0.02em",
            color: "#E8E4D9"
          }}>
            Terroir <span style={{ color: "#C4A962" }}>Study</span>
          </h1>
          <div style={{ fontSize: "11px", color: "#a98d69", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "2px" }}>
            WSET Level 3 · {mode === "home" ? "Study guide" : mode === "principles" ? "Principles" : mode === "exam" ? "Mock exam" : mode === "drill" ? "Map drill" : mode === "styles" ? "Styles side by side" : mode === "written" ? "Written answers" : mapCountry}
          </div>
        </div>
        {mode !== "quiz" && !noMap && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
            {Object.keys(COUNTRIES).map(c => (
              <button
                key={c}
                onClick={() => handleCountryClick(c)}
                aria-pressed={country === c}
                style={{
                  padding: "6px 12px",
                  background: country === c ? "#C4A962" : "transparent",
                  color: country === c ? "#1a1a1a" : "#a98d69",
                  border: country === c ? "none" : "1px solid #2a2520",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: country === c ? "600" : "400",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── Mode Tabs ── */}
      <div className="mode-tabs" style={{
        display: "flex",
        gap: "4px",
        padding: "12px 20px",
        borderBottom: "1px solid #2a2520"
      }}>
        {modes.map(m => (
          <button
            key={m.id}
            className="mode-tab"
            aria-pressed={mode === m.id}
            onClick={() => {
              setMode(m.id);
              setQuizMapClick(null);
            }}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "10px",
              background: mode === m.id ? "#C4A962" : "transparent",
              color: mode === m.id ? "#1a1a1a" : "#a98d69",
              border: mode === m.id ? "none" : "1px solid #2a2520",
              borderRadius: "8px",
              fontSize: "12px",
              fontWeight: mode === m.id ? "600" : "400",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            <span className="mode-icon">{m.icon}</span> {m.label}
          </button>
        ))}
      </div>

      {/* ── Main Content ── */}
      <main className={mode === "taste" ? "taste-first" : mode === "quiz" && !quizMapQ ? "quiz-no-map" : undefined} style={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "900px",
        margin: "0 auto"
      }}>
        {mode === "explore" && (
          <WeakSpots on={heatOn} onToggle={() => setHeatOn((h) => !h)} counts={heat?.counts ?? {}}
            regionName={heat ? REGIONS[activeRegion]?.name : null}
            regionBand={heat ? bandFor(heat.totals[activeRegion]) : null}
            onQuizRegion={() => quizRegion(activeRegion)} />
        )}

        {/* Map (an exam is not an open-book screen, so no map there) */}
        <div className="map-block" style={{
          padding: "16px 20px 0",
          display: noMap ? "none" : "flex",
          justifyContent: "center"
        }}>
          <div className={`map-frame${mode === "explore" ? " map-frame-large" : mode === "quiz" ? "" : " map-frame-medium"}`}>
            <SafetyNet key={`${mode}-${mapCountry}-${showDetail}`}>
            {showDetail ? (
              <Suspense fallback={null}><DetailMap regionKey={activeRegion} /></Suspense>
            ) : (
              <Suspense fallback={<div style={{ aspectRatio: "500 / 420" }} />}>
              <CountryMap
                activeRegion={mode === "quiz" ? quizReveal : activeRegion}
                onRegionClick={handleRegionClick}
                quizMode={mode === "quiz"}
                heat={heat?.colours}
              />
              </Suspense>
            )}
            </SafetyNet>
          </div>
        </div>

        {mode !== "quiz" && !noMap && (
          <RegionChips country={country} activeRegion={activeRegion} onSelect={(key) => { setActiveRegion(key); setZoomed(false); showNotesOnPhone(); }} />
        )}

        {/* Zoom and print: their own block, so they never sit on top of the heading */}
        {mode !== "quiz" && !noMap && (
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", padding: "8px 0 0" }}>
            {canZoom && (
              <button onClick={() => setZoomed((z) => !z)} style={quietButton}>
                {showDetail ? `← Back to ${mapCountry}` : `Zoom into ${REGIONS[activeRegion]?.name} →`}
              </button>
            )}
            <button onClick={() => window.print()} style={quietButton} title="One revision sheet for this region">
              🖨 Print summary
            </button>
          </div>
        )}

        {/* Active region name */}
        {mode !== "quiz" && !noMap && (
          <h2 className="region-heading" style={{
            textAlign: "center",
            padding: "8px 0 4px",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "24px",
            fontWeight: "600",
            color: REGIONS[activeRegion] ? readable(REGIONS[activeRegion].color) : "#E8E4D9"
          }}>
            {REGIONS[activeRegion]?.name}
            <span style={{
              display: "block",
              fontSize: "11px",
              color: "#a98d69",
              fontFamily: "'Source Sans 3', sans-serif",
              fontWeight: "400",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginTop: "4px"
            }}>
              {REGIONS[activeRegion]?.climate}
            </span>
          </h2>
        )}

        {/* Content Panel */}
        <div className="content-panel" style={{ padding: "16px 20px 40px" }}>
          <Suspense fallback={<p style={{ color: "#a98d69", fontSize: "13px" }}>Loading…</p>}>
          {/* Always mounted, so a paper in progress and its clock survive a trip to another tab */}
          {examSeen && (
            <div style={{ display: mode === "exam" ? "block" : "none" }}>
              <SafetyNet><MockExam active={mode === "exam"} /></SafetyNet>
            </div>
          )}
          <SafetyNet key={`${mode}-${restored}`}>
          {mode === "home" && <HomePage onCountry={(c) => { setCountry(c); setActiveRegion(COUNTRIES[c][0]); setZoomed(false); setMode("explore"); }} onRegion={studyRegion} onMode={openTab} />}
          {mode === "principles" && <PrinciplesPanel onMode={setMode} onQuizTopic={quizTopic} />}
          {mode === "explore" && <ExplorePanel region={activeRegion} />}
          {mode === "connect" && <ConnectionChain region={activeRegion} />}
          {mode === "taste" && <TastePanel region={activeRegion} onRegion={(key) => { const c = countryOf(key); if (c) setCountry(c); setActiveRegion(key); setZoomed(false); }} />}
          {mode === "drill" && <MapDrill onStudyRegion={studyRegion} />}
          {mode === "styles" && <StylesPanel onStudyRegion={studyRegion} />}
          {mode === "written" && <WrittenPractice onStudyRegion={studyRegion} />}
          {mode === "quiz" && (
            <QuizMode
              mapClick={quizMapClick}
              clearMapClick={() => setQuizMapClick(null)}
              onQuestionCountry={setQuizCountry}
              onQuestionKind={setQuizMapQ}
              onReveal={setQuizReveal}
              onStudyRegion={studyRegion}
              startRegion={quizStart}
              startFilter={quizFilter}
              key={quizStart ?? quizFilter ?? "all"}
            />
          )}
          </SafetyNet>
          </Suspense>
        </div>
      </main>
      <SafetyNet><Suspense fallback={null}><BackupPanel onRestored={() => setRestored((n) => n + 1)} /></Suspense></SafetyNet>
    </div>
  
    </>
  );
}
