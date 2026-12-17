import { Figure, ink } from "../Figure.jsx";
import { HARD, SOFT, small } from "./foodLook.js";

// Dish by dish: each card is a dish, the wine that suits it, why, and what to
// avoid. Every pairing restates a rule on the Food cards or a Food question
// (sv-28 to sv-50). Named examples come from the wine writers in SOURCES.
const WHITE = "#E9D27A";
const RED = "#8E2C3A";
const EITHER = "#C98B8B"; // white, rosé or red: the rule does not say which

export const PAIRS = [
  { dish: "Oysters with lemon", eg: "Muscadet or Chablis", src: "oysters", icon: "🦪", wine: "A high-acid white", glass: WHITE,
    why: "The lemon makes the wine seem less acidic, fuller and fruitier.", avoid: "A low-acid white: it tastes flat." },
  { dish: "A salty, fatty steak", eg: "Cabernet Sauvignon or Malbec", src: "steak", icon: "🥩", wine: "A tannic red", glass: RED,
    why: "Salt and fat smooth the wine's tannin.", avoid: null },
  { dish: "A fiery chilli curry", eg: "An off-dry Riesling or Gewürztraminer", src: "spice", icon: "🌶️", wine: "An off-dry, fruity white, not too high in alcohol", glass: WHITE,
    why: "Chilli makes tannin and alcohol taste harsher, so fruit, some sweetness and moderate alcohol are safer.", avoid: "A strong, tannic red: the alcohol burns and the tannin turns bitter." },
  { dish: "Charred, bitter greens", icon: "🥬", wine: "A white or a low-tannin red", glass: WHITE,
    why: "Bitterness in the food adds to the bitterness of tannin and oak.", avoid: "A tannic or oaky wine." },
  { dish: "A sweet dessert", eg: "Sauternes with crème brûlée", src: "dessert", icon: "🍰", wine: "A wine at least as sweet as the dessert", glass: EITHER,
    why: "Sweet food makes a wine seem less sweet and fruity, and more bitter and acidic.", avoid: "A dry wine: it tastes thin and sour." },
  { dish: "A sharp vinaigrette salad", icon: "🥗", wine: "A wine at least as acidic as the dressing", glass: EITHER,
    why: "Acid in the food softens an acidic wine.", avoid: "A low-acid white: it tastes flat." },
  { dish: "A tomato pasta sauce", icon: "🍝", wine: "A red at least as acidic as the sauce", glass: RED, eg: "Chianti Classico", src: "tomato",
    why: "Acid in the sauce makes the wine seem less acidic, so a high-acid red stays fresh.", avoid: "A low-acid red: it tastes flat." },
  { dish: "Rich, oily food", icon: "🍤", wine: "A high-acid wine", glass: EITHER,
    why: "Acidity cuts the oily, heavy feel and refreshes the palate.", avoid: null },
  { dish: "A dish rich in umami", icon: "🍄", wine: "A fruity, low-tannin wine", glass: EITHER,
    why: "Umami makes wine seem harder, like sweetness does; a little salt or acid in the dish helps.", avoid: "A tannic wine." },
  { dish: "A dish you can't predict", icon: "🍽️", wine: "A simple, unoaked, off-dry wine", glass: EITHER,
    why: "Low-risk wines are rarely bad, if less exciting.", avoid: null }
];

// Where each named example comes from. The rule on the card is WSET's; the
// example is a classic match that these writers give for it.
export const SOURCES = {
  oysters: { title: "Fiona Beckett, Matching Food & Wine: wine with oysters", url: "https://matchingfoodandwine.com/news/pairings/20061230_1" },
  steak: { title: "Decanter: what wine with steak?", url: "https://www.decanter.com/learn/advice/wine-steak-ask-decanter-400770/" },
  spice: { title: "Decanter: the wine style for spicy foods", url: "https://www.decanter.com/learn/advice/what-s-the-wine-style-for-spicy-foods-51397/" },
  dessert: { title: "Falstaff: how to pair wine with dessert", url: "https://www.falstaff.com/en/news/how-to-pair-wine-with-dessert" },
  tomato: { title: "Halliday Wine Companion: the art of food and wine pairing", url: "https://winecompanion.com.au/resources/food-and-wine/the-art-of-food-and-wine-pairing" }
};

const Glass = ({ colour }) => (
  <svg viewBox="0 0 20 28" width="16" height="22" aria-hidden="true" style={{ flex: "none" }}>
    <path d="M3 2 H17 Q17 13 10 15 Q3 13 3 2 Z" fill={colour} stroke="#E8E4D9" strokeWidth="1" />
    <path d="M10 15 V25 M5 26 H15" stroke="#E8E4D9" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const FoodPairs = () => (
  <Figure
    title="Dish by dish: which wine?"
    idea="Each card is a dish, the wine that suits it, and why. The why is always one of the food rules below; where a wine writer names a classic match, it is given as an example, linked to the source. A gold glass means a white, a red glass a red, a pink glass any colour."
    remember="Oysters with lemon: high-acid white, such as Muscadet. Salty, fatty steak: tannic red, such as Cabernet Sauvignon. Chilli: off-dry, fruity white, not too high in alcohol, such as off-dry Riesling. Dessert: a wine at least as sweet, such as Sauternes. Unsure: simple, unoaked, off-dry.">
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "10px" }}>
      {PAIRS.map((p) => (
        <div key={p.dish} style={{ background: "#1a1714", borderRadius: "8px", padding: "10px 12px", minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span aria-hidden="true" style={{ fontSize: "24px", lineHeight: 1 }}>{p.icon}</span>
            <span style={{ fontSize: "13px", color: ink.head, fontWeight: 600 }}>{p.dish}</span>
          </div>
          <div aria-hidden="true" style={{ color: ink.label, fontSize: "14px", margin: "2px 0 2px 8px" }}>↓</div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Glass colour={p.glass} />
            <span style={{ fontSize: "13px", color: SOFT }}><span className="visually-hidden">Pair with </span>{p.wine}</span>
          </div>
          {p.eg && <p style={{ ...small, color: ink.head }}>For example: <a href={SOURCES[p.src].url} target="_blank" rel="noreferrer" title={SOURCES[p.src].title} style={{ color: "#C4A962" }}>{p.eg}</a></p>}
          <p style={small}>{p.why}</p>
          {p.avoid && <p style={{ ...small, color: HARD }}>✗ Avoid {p.avoid.charAt(0).toLowerCase() + p.avoid.slice(1)}</p>}
        </div>
      ))}
    </div>
  </Figure>
);
