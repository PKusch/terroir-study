<div align="center">

<img src="public/wine-icon.svg" width="84" alt="Terroir Study logo: a wine glass in a gold ring" />

# Terroir Study

**Learn where wine comes from by looking at the map.**
A visual study tool for WSET Level 3, built around maps, the reasons behind each region, and practice that remembers what you get wrong.

[![deploy](https://github.com/PKusch/terroir-study/actions/workflows/deploy.yml/badge.svg)](https://github.com/PKusch/terroir-study/actions/workflows/deploy.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-C4A962)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![No UI libraries](https://img.shields.io/badge/UI%20libraries-none-722F37)

### [**→ Try it live**](https://pkusch.github.io/terroir-study/)

[What it does](#what-it-does) · [Screenshots](#screenshots) · [Regions](#regions-covered) · [How far to trust it](#how-far-to-trust-the-facts) · [Run it](#run-locally)

<br />

<img src="docs/screenshots/explore.jpg" width="680" alt="The Explore screen: a map of France with Bordeaux selected and its climate, soils and style underneath" />

<br />

| 🌍 **9** countries | 🗺️ **77** regions | 📍 **439** places on the map | ❓ **1395** quiz questions | 🍇 **124** grapes | ✅ **290** tests |
|:---:|:---:|:---:|:---:|:---:|:---:|

</div>

---

## The idea

### The problem

I'm studying for WSET Level 3 and discovered that every wine study app treats wine knowledge as text-based trivia. Flashcard apps ask "What is Burgundy's climate?" and expect you to recall a word. But wine is inherently **spatial** and **visual** — understanding *why* Merlot dominates Bordeaux's Right Bank requires seeing the clay soils, understanding the maritime climate, and connecting that to winemaking decisions.

The existing tools fail because they:
- Treat regions as isolated facts rather than connected systems
- Lack visual/spatial context (maps, climate overlays, soil relationships)
- Test recall instead of understanding
- Scatter information across flashcards with no coherent mental model

### The answer

Terroir Study is **map-first and connection-oriented**. Instead of memorising facts in isolation, you learn *why* each region works the way it does — from climate through to glass.

## What it does

Ten tabs, one map. Each one reads from the same data, so what you explore is what you are quizzed on.

```mermaid
flowchart LR
    E["🗺️ Explore<br/>click a region"] --> C["🔗 Connect<br/>climate → soil → grapes → style"]
    C --> Q["✦ Quiz<br/>remembers what you get wrong"]
    E --> T["🍷 Taste<br/>pick a region, taste a wine from it"]
    Q -- "weak areas: study →" --> E
    D["📍 Map drill<br/>find it, name it, place it"] -- "what you missed: study →" --> E
    Q -- "missed and not-yet-seen papers" --> M["📝 Mock exam<br/>timed, marked at the end"]
    S["🍾 Styles<br/>methods side by side"] -- "study →" --> E
    W["✍️ Written<br/>answer, then tick your points"] -- "study →" --> E
    P["📚 Principles<br/>59 diagrams, revision sheet"] -- "see it in →" --> E
    Q -- "see it in a diagram" --> P
```

The Quiz, Taste and the revision sheet's *Test me* keep a record in your browser. The mock exam reads the quiz record to build its *Missed before* and *Not yet seen* papers, and the map drill and the exam save nothing.

## Screenshots

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/explore.jpg" alt="Explore" /><br /><b>🗺️ Explore</b><br /><sub>Click a region, zoom into its villages, print a one-page summary</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/connect.jpg" alt="Connect" /><br /><b>🔗 Connect</b><br /><sub>The chain from climate to glass, one link at a time</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/quiz.jpg" alt="Quiz" /><br /><b>✦ Quiz</b><br /><sub>Map, connection and scenario questions with spaced repetition</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/taste.jpg" alt="Taste" /><br /><b>🍷 Taste</b><br /><sub>Body, acidity, tannin and aromas, marked against the grape</sub></td>
    <td align="center"><img src="docs/screenshots/exam.jpg" alt="Mock exam" /><br /><b>📝 Mock exam</b><br /><sub>The multiple choice alone, or the full two-hour theory paper</sub></td>
    <td align="center"><img src="docs/screenshots/drill.jpg" alt="Map drill" /><br /><b>📍 Map drill</b><br /><sub>Click where Tokaj is; see your click, the real spot and the miss</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/service.jpg" alt="Styles, showing the Service cards" /><br /><b>🍾 Styles</b><br /><sub>Sparkling, fortified, service and food, side by side</sub></td>
    <td align="center"><img src="docs/screenshots/written-full.jpg" alt="Written, showing a full 25-mark question" /><br /><b>✍️ Written</b><br /><sub>One question, or a full 25-mark one with a model answer</sub></td>
    <td align="center"><img src="docs/screenshots/spot.jpg" alt="Taste, showing Spot the errors after a check" /><br /><b>🔍 Spot the errors</b><br /><sub>Find the lines in a tasting note that would lose marks</sub></td>
  </tr>
</table>

**Diagrams for the hard ideas.** Climate, viticulture, winemaking, wine law, tasting, price, health and every Styles family have their own diagrams, most of them interactive, each with its sources and a line to remember. After a quiz or mock-exam answer, a link opens the diagram that explains it, and every line to remember is gathered on one printable revision sheet, with a *Test me* mode that turns them into cards:

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/climate.jpg" alt="Slope and aspect: parallel sun rays landing closer together on the slope facing the equator, with the sunlight per square metre for each slope" /><br /><b>Climate</b><br /><sub>Slope and aspect, altitude, currents, continentality and more</sub></td>
    <td align="center" width="50%"><img src="docs/screenshots/viticulture.jpg" alt="Parts of the vine: a trained vine you can click part by part" /><br /><b>Viticulture</b><br /><sub>A vine you can click, pruning, frost defences, hazards through the year</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/sparkling.jpg" alt="The traditional method, step by step, at the riddling step with the bottle tilted neck down" /><br /><b>Sparkling</b><br /><sub>Step through the traditional method, bottle and all</sub></td>
    <td align="center"><img src="docs/screenshots/law.jpg" alt="Naming the grapes: a blend builder showing which grape names the EU, USA and Australia allow" /><br /><b>Wine law</b><br /><sub>Build a blend and see what each market lets the label say</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/answer-link.jpg" alt="A quiz answer on carbonic maceration with a See it in a diagram link to the Carbonic maceration diagram" /><br /><b>Answers link to diagrams</b><br /><sub>Get one wrong and open the picture that explains it</sub></td>
    <td align="center"><img src="docs/screenshots/testme.jpg" alt="The revision sheet's Test me mode: a card titled The wine bands with its line to remember shown, and I knew it and Not yet buttons" /><br /><b>Revision sheet</b><br /><sub>All 59 lines to remember, to read, print or test yourself on</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="170"><img src="docs/screenshots/mobile.jpg" alt="The app on a phone" width="170" /><br /><img src="docs/screenshots/quiz-phone.jpg" alt="A quiz question on a phone, with no map" width="170" /></td>
    <td valign="top">

**Works on a phone.** The ten tabs and nine country buttons fit a small screen, the map scales to the width, and every drill works with a finger. On Taste the tasting tools come first, with the map below them. In the quiz the map shows only for questions you answer on it and a dropdown replaces the rows of filter buttons, so a question and its options fit one screen, and picking a region in Explore or Connect scrolls down to its notes. Nothing is installed and nothing is sent anywhere: your progress stays in your browser, and a button at the foot of the page saves it to a file.

**Choose your paper.** The mock exam offers a random mix in the real paper's proportions, fixed numbered papers you can compare week to week (26 so far, with room for 30), and papers built from what you have missed or not yet seen.

<img src="docs/screenshots/exam-setup.jpg" alt="Choosing a mock exam paper" width="420" />

</td>
  </tr>
</table>

### What each mode does

**🏠 Home** — Where the app opens. *Try it live* starts exploring. A world map shows the fifteen syllabus countries in gold (switch to *Europe* to see the eight European ones up close); click one to open its map. Below it, every country has its regions one click away, and the syllabus is laid out the way WSET's own Level 3 specification is: two units and six learning outcomes, the marks each carries, where to study each in the app, and what the app does not cover yet.

<img src="docs/screenshots/home.jpg" width="640" alt="The home page: Learn where wine comes from, and why, with Try it live, the app's numbers (countries, regions, places, quiz questions, grapes and diagrams), and a world map with the fifteen syllabus countries in gold" />

**📚 Principles** — The general topics behind every region, with their sources: *Tasting* (how WSET's Systematic Approach to Tasting works, described in the app's own words with a link to WSET's grid, with four diagrams: a note in four parts, choosing one step on a scale, where aromas come from, and readiness for drinking), *Climate* (nine diagrams: the wine bands on a world map, climate bands with where grapes do best, what warmth does to the grape, maritime against continental from real monthly temperatures, day and night, ocean currents and fog, altitude, slope and aspect, and soil), *Viticulture* (eighteen diagrams: species to clone, a vine you can click part by part, inside the grape, berry size and skin, a month-by-month chart of the vine's year for both hemispheres, coulure and millerandage, what ripening changes, the grower's year, planting density, pruning, canopy, irrigation, hazards through the year, frost defences, weather and disease, grafting and phylloxera, ways of farming, and hand against machine harvest), *Winemaking* (nine diagrams: white, red and rosé step by step, a fermentation tank you can stop or fortify, managing a red cap, carbonic maceration, malolactic conversion, lees, barrel size and age, clearing and stabilising, and three ways to a sweet wine), *Wine law* (six diagrams: the EU quality pyramid in each country's words, a bottle that fills to what each label claim requires, a blend builder showing which grape names the EU, USA and Australia allow, places inside places, a made-up EU label to read part by part, and a timeline from 1935 to 2023), *Price* (the specification's commerce factors, with a price builder you switch factors on and off in) and *Health* (units, drinking guidelines, and the health and social harms of drinking too much, with a units calculator and a week of 14 units drawn as glasses). A *Revision sheet* button gathers every diagram's line to remember on one page, to read, print or test yourself on. *Service* and *Food* link to their cards in Styles.

**🗺️ Explore** — Click any region on the map of France, Italy, Spain, Germany, Austria, Portugal, Hungary, Greece or the New World, or pick it from the row of buttons under the map when the shapes are too small to click, then *Zoom into* it to see its villages and districts marked where they really are. *Print summary* gives a one-page revision sheet for the region on screen. See climate, soils, grapes, winemaking, and style in context. Browse sub-regions, grape varieties, and quality hierarchies. *Show my weak spots* shades every region by how often you answer its quiz questions right: red under 50%, gold 50 to 74%, green 75% or more, and grey until a region has two answers. *Quiz this region only* then starts the quiz on the region on screen, with *Show all* to go back to everything.

<img src="docs/screenshots/weakspots.jpg" width="560" alt="The France map with Show my weak spots on: Bordeaux and the Loire red, the two Rhônes gold, Champagne, Burgundy and Alsace green, the rest grey" />

**🔗 Connect** — The core differentiator. For each region, see the full chain: Climate → Soil → Grapes → Winemaking → Style. Understand *why* Champagne uses chalk soils, *why* Alsace is dry despite being northerly, *why* Chenin Blanc can be made in every style.

**✦ Quiz** — Three question types that test understanding, not just recall. Questions cover every region in the app, and the map switches to the country of the question:
- **Map questions** — "Click the region famous for galets"
- **Connection questions** — "Why is Merlot dominant on the Right Bank?"
- **Scenario questions** — "A Champagne producer wants a richer style. What would they do?"

Study everything, one country at a time, *Fortified* (Port, Madeira, Sherry, the French Vins Doux Naturels, Marsala and Rutherglen Muscat), *Sparkling* (Champagne, the Crémants, Cava, Prosecco, Asti, Franciacorta, Trento, Sekt and Cap Classique), *Service* (serving, storing, faults and food pairing), *Vineyard* (climate and viticulture in general), *Winery* (winemaking in general), *Law* (labels and quality levels) or *Principles* (tasting, price and health), each across every country, switch on *Due only* to drill just the questions you got wrong recently, keep an eye on the *Study plan* card (days in a row you have studied and, once you enter your exam date, a countdown and how many new questions a day would meet every question once before the last week, which is left for mock papers), and click any weak area to jump to that region's notes, or any diagram under *Diagrams to look at again* to see the picture behind the answers you got wrong. On a multiple-choice question, press 1 to 4 to answer, Enter for the next one, and D to open the diagram that explains it.

**🍷 Taste** — Tasting practice without a glass. The app names a wine it knows ("You are tasting: Nebbiolo from Piedmont"). You set its body, acidity and, for reds, tannin to low, medium or high, and tick the aromas you expect from eight words (the grape's own plus a few from other grapes of the same colour). Press Check and each row is marked against the grape profile, the aroma words turn green (right), red (wrong pick) or gold (missed), and a short "Why" card explains the answer from the grape and the region. Click a region on the map to taste a wine from there. This is the exam's Systematic Approach to Tasting, cut down to what the app has data for. *Spot the errors* shows a full tasting note written by a student, with two or three lines that would lose marks: 'yellow' instead of 'lemon', 'high' instead of 'pronounced', a range such as 'medium(+) to high', 'drink now' with nothing after it, vague words such as 'berries', fewer than five aromas, 'same as nose', a heading left blank, or medium(+) on alcohol. Tap the lines you would fix and press Check, and each mistake is explained. The rules come from WSET's own list of common tasting-exam errors. *Tell them apart* pairs a grape with the one it is most easily mistaken for, such as Merlot and Dornfelder or Verdejo and Silvaner, describes one of the two (its body, acidity, tannin and the aromas only it has) and asks which it is, then sets the two side by side. The pairs come from the app's own grape profiles, not from a WSET list: the same colour, nearly the same structure, and some aromas in common, with related words such as 'apple' and 'green apple' counted as one smell.

<img src="docs/screenshots/apart.jpg" width="560" alt="Tell them apart after an answer: a full-bodied red with mint, cedar and green bell pepper is Cabernet Sauvignon, set side by side with Blaufränkisch" />

**📝 Mock exam** — A timed paper of multiple-choice questions, marked at the end. Choose a full paper (50 questions, like the multiple-choice part of the WSET Level 3 exam, which has a 55% pass mark and no marks lost for wrong answers), a half paper or a quick ten, and draw from every country or one. Drawn from every country, a paper follows the real exam's mix by learning outcome: 8 questions on the vineyard and the winery, 28 on still wines, 5 on sparkling, 5 on fortified and 4 on service, food and health, scaled down for a shorter paper. Questions on the tasting grid are left out, because tasting is a separate exam. Papers 1 and 2 are frozen: they are the same every time and never change, even as questions are added, so you can compare scores from week to week. Papers 3 onwards take everything else, a new one appearing as the bank grows, and no question is on two papers. *Missed before* and *Not yet seen* build a paper from your quiz history. The options are shuffled, you see no answers until you hand in, and the clock hands the paper in for you at zero. The clock is this app's own, 72 seconds a question (60 minutes for a full paper): WSET gives two hours for its whole written paper and sets no time for the multiple-choice part alone. The result shows your score against the 55% pass mark, a split by part of the syllabus and by country, and every question you missed with your answer, the right one and why. It never touches your quiz progress, and a paper in progress survives a trip to another tab. *Full theory paper* sets the whole theory exam in one sitting, under one two-hour clock: 50 multiple-choice questions in the same mix, then four written questions of 25 marks each, three on still wines from different countries and the fourth on a sparkling or fortified wine, each ending in service or food as in WSET's sample paper. When you hand in, the multiple choice is marked for you, you tick the model points your written answers made, and each part is judged on its own against 55% (28 of 50, and 55 of 100). Its results also score the multiple choice by part of the syllabus. *Visual learning* is untimed multiple choice with a picture to explain it: each question comes first, and the diagram that explains it waits below, behind *Show the visual explanation*, for when you want it (all 59 diagrams, or one page at a time). After each answer you see why, and the line to remember. Unlike the papers, its answers do count in your quiz record. Its address is `#exam/visual`.

**📍 Map drill** — Learn where things are, ten questions a round, for every country or one. *Find it* gives you a region's name and you click it on the map. *Name it* lights a region up and you pick its name from four. *Place it* gives you a village or district, such as Mád or Pauillac, and you click where it is on the zoomed map; a hit is within a twelfth of the map's width, and the answer is shown with a dot and a line to your click. *Recall it* lights a region up with no options at all: you type its name, as if labelling a blank map. Accents and capitals do not matter, either half of a double name counts (Jerez or Sherry), and one slip of a letter is forgiven when no other region is just as close. At the end you see what you missed, with a link to study each one. It never touches your quiz progress.

**🍾 Styles** — The ways of making one family of wine, side by side, with diagrams above the cards: six sparkling methods compared step by step, a step-through of the traditional method from tirage to disgorging, and the sweetness terms on one scale; when the spirit goes into each fortified wine, Port's ruby and tawny families, the Sherry solera and its styles, and Madeira's heating and Marsala's years in wood; serving temperatures on a thermometer and glass shapes; and a grid of what each part of a dish does to a wine. Each family has its own address, such as `#styles/sparkling`. *Sparkling* sets the traditional, transfer, tank, Asti and ancestral methods and carbonation next to each other (where the second fermentation happens, how long on the lees, how the wine is cleared, what it tastes like), with the EU sweetness terms from Brut Nature to Doux. *Fortified* does the same for Port, Madeira, Sherry, Vin Doux Naturel, Marsala and Rutherglen Muscat. *Service* covers serving temperatures, glasses, opening sparkling wine, decanting, storing wine and keeping it once open, with a table of common faults and their smells. *Food* shows what sweetness, umami, salt, acidity, bitterness, chilli heat and fat in a dish do to a wine, with WSET's high-risk and low-risk groups. These two carry guaranteed marks in questions 3 and 4 of the written paper. Each card links to the regions that make it.

**✍️ Written** — Practice for the written part of the theory paper, which has four questions of 25 marks each and needs 55% on its own. The app asks a question about one region, using WSET's command words (identify, describe, explain, each with WSET's meaning shown). You can stick to one kind of question (climate and soils, growing and making, styles, or quality levels). You write your answer, then see the points from that region's notes and tick the ones you made. *Full 25-mark question* sets a whole question in the shape of WSET's sample paper: parts on climate and soils, growing and making, styles and quality levels, each with its marks, then a service or food part such as storing a cork-sealed wine, decanting a mature Vintage Port, opening sparkling wine or matching a chilli dish. Each part has its own answer box; the points from the notes then show as a model answer, and each part earns one mark per point ticked, up to its marks, out of 25. It is a self-check, not WSET's mark scheme, which WSET does not publish, and nothing is saved.

### The exam at a glance

| Part of the WSET Level 3 exam | What it asks | Where to practise here |
|---|---|---|
| Theory: multiple choice | 50 questions, one mark each, 55% to pass; 8 vineyard and winery, 28 still wines, 5 sparkling, 5 fortified, 4 service, food and health | ✦ Quiz, and 📝 Mock exam › *Multiple choice* |
| Vineyard, winery, law and price | The general principles behind every region (learning outcome 1, plus law and commerce) | 📚 Principles |
| Theory: written | Four questions of 25 marks, split into parts, 55% to pass on its own | ✍️ Written › *One question* or *Full 25-mark question* |
| Both theory parts together | Two hours in one sitting | 📝 Mock exam › *Full theory paper* |
| Service and food | Marks inside written questions 3 and 4, and some multiple choice | 🍾 Styles › *Service* and *Food*, and the Quiz's *Service* filter |
| Tasting | Two wines, written up with WSET's tasting grid | 🍷 Taste › *Describe a wine*, *Spot the errors* and *Tell them apart* |
| Where things are | Asked across every part | 🗺️ Explore and 📍 Map drill |
| What to revise next | Your own weakest regions | 🗺️ Explore › *Show my weak spots*, then *Quiz this region only* |

What changed recently, day by day, is in the [changelog](CHANGELOG.md).

## Regions Covered

| | Country | Regions |
|:-:|---|---|
| 🇫🇷 | **France** | Bordeaux · Burgundy · Northern Rhône · Southern Rhône · Loire Valley · Alsace · Champagne · Languedoc-Roussillon · Provence · South-West · Beaujolais |
| 🇮🇹 | **Italy** | Piedmont · Tuscany · Veneto · Southern Italy · Abruzzo · Marche · Umbria · Lazio · Friuli-Venezia Giulia · Trentino-Alto Adige · Franciacorta |
| 🇪🇸 | **Spain** | Rioja · Ribera del Duero · Priorat · Sherry (Jerez) · Rías Baixas · Rueda · Cava (Penedès) · Penedès (still wines) · Toro · Navarra · Calatayud · Cariñena · Bierzo · Valencia · Jumilla · Yecla · La Mancha · Valdepeñas · Montsant · Catalunya · Castilla y León |
| 🇩🇪 | **Germany** | Mosel · Rheingau · Pfalz · Nahe · Rheinhessen · Baden · Franken |
| 🇦🇹 | **Austria** | Niederösterreich · Burgenland · Steiermark |
| 🇵🇹 | **Portugal** | Vinho Verde · Douro · Alentejo · Dão · Bairrada · Lisboa · Madeira |
| 🇭🇺 | **Hungary** | Tokaj · Eger · Villány |
| 🇬🇷 | **Greece** | Santorini · Naoussa · Nemea |
| 🌎 | **New World** | California · Australia · New Zealand · South Africa · Chile · Argentina · Oregon · Washington · New York · Ontario · British Columbia |

*Every country has its own hand-projected map, built from real latitude and longitude, with its capital, its main rivers and its neighbours drawn faintly. The quiz covers all of them.*

<details>
<summary><b>Region by region: what the app says about each</b></summary>

France (11 regions) with geographically accurate map, Paris as orientation marker, and major rivers:

- **Bordeaux** — Left Bank / Right Bank, Cabernet Sauvignon & Merlot blends
- **Burgundy** — Chablis through Mâconnais, Pinot Noir & Chardonnay terroir expression
- **Northern Rhône** — Côte-Rôtie, Hermitage, Syrah on steep granite slopes
- **Southern Rhône** — Châteauneuf-du-Pape, Grenache-based blends, galets
- **Loire Valley** — Muscadet, Vouvray, Sancerre, Chenin Blanc versatility
- **Alsace** — Riesling, Gewurztraminer, Vosges rain shadow
- **Champagne** — Chalk soils, méthode traditionnelle, marginal climate
- **Languedoc-Roussillon** — Bulk to quality revolution, Vin Doux Naturel
- **Provence** — Rosé capital, Bandol Mourvèdre
- **South-West** — Cahors Malbec, Madiran Tannat, micro-oxygenation origin
- **Beaujolais** — Gamay, 10 Crus on granite, carbonic maceration

Italy (11 regions) with its own map, Rome as orientation marker, the Po, and Sicily and Sardinia drawn in outline:

- **Piedmont** — Nebbiolo in Barolo and Barbaresco, Barbera, Dolcetto, Moscato d'Asti, Gavi; fog, Alps and calcareous marl
- **Tuscany** — Sangiovese from Chianti to Brunello, Bolgheri and the Super Tuscan story, galestro and alberese
- **Veneto** — Corvina and appassimento (Valpolicella, Ripasso, Amarone, Recioto), Soave, Prosecco by the tank method
- **Southern Italy** — Aglianico (Taurasi, Vulture), Fiano and Greco, Primitivo and Negroamaro, Etna and Marsala; heat moderated by altitude and sea
- **Abruzzo** — Adriatic breezes and cool mountain nights; deep, soft Montepulciano on calcareous clay; much of the wine made by co-operatives
- **Marche** — Verdicchio with high acidity and an almond finish; Castelli di Jesi near the sea, and Matelica inland, more structured
- **Umbria** — Sagrantino di Montefalco, thick-skinned and very tannic, with long ageing rules; Orvieto, where autumn fog off Lake Corbara brings botrytis for sweet wines
- **Lazio** — volcanic soils and warm sea breezes; fresh, light whites such as Frascati
- **Friuli-Venezia Giulia** — the Alps to the north and the Adriatic to the south; Friulano, Pinot Grigio and Ribolla Gialla, structured Collio whites on marl and sandstone, and amber skin-contact wines
- **Trentino-Alto Adige** — Alpine slopes from 200 to 1,000 m, warmed by air from Lake Garda; Lagrein, Teroldego and Schiava reds, aromatic whites, and Trento DOC sparkling from Chardonnay
- **Franciacorta** — glacial moraine hills between Lake Iseo and Brescia in Lombardy; traditional-method sparkling from Chardonnay, Pinot Nero and Pinot Bianco, 18 months on the lees for non-vintage up to 60 for Riserva; Satèn is white grapes only, Brut, with softer bubbles

Spain (21 regions) with its own map, Madrid as orientation marker, the Ebro, and Portugal drawn in outline:

- **Rioja** — Tempranillo blends across Rioja Alta, Alavesa and Oriental; the Cantabrian shield, clay-limestone, and the Crianza–Reserva–Gran Reserva oak ladder
- **Ribera del Duero** — Tempranillo (Tinto Fino) at altitude on the Duero plateau; hot days, cold nights, frost, and darker, firmer wines than Rioja
- **Priorat** — Old-vine Garnacha and Cariñena on licorella slate terraces; tiny yields, concentrated reds, DOQ status
- **Sherry (Jerez)** — Palomino on albariza; Fino and Manzanilla under flor, Oloroso oxidative, Amontillado between, Pedro Ximénez sweet; the solera system
- **Rías Baixas** — cool, wet Atlantic Galicia on granite; Albariño on pergolas raised off the damp ground against fungal disease; tiny holdings; the 100% Albariño and 70% rules, five sub-zones, Barrica and bottle-fermented sparkling (from the DO's 2024 specification)
- **Rueda** — Verdejo on a high Duero plateau with cold winters, late frosts and a big day–night swing; stony soils, machine harvest at night against oxidation; the 2024 rule that principal varieties make at least 75%; Dorado and sparkling
- **Cava (Penedès)** — traditional-method sparkling around Sant Sadurní d'Anoia; Macabeo, Xarel·lo and Parellada; at least 9 months on the lees for Guarda, 30 for Gran Reserva and 36 for Paraje Calificado; dosage from Brut Nature to Dulce
- **Toro** — a high, dry plateau; thick-skinned Tinta de Toro (Tempranillo) high in sugar and tannin, and very old vines on sand
- **Navarra** — Garnacha, Tempranillo and international grapes; known for deep rosado made by bleeding the red vat
- **Calatayud** — high, dry and cold at night; old Garnacha bush vines on poor, stony soils
- **Cariñena** — hot summers, cold winters and the dry cierzo wind; broad Garnacha reds, and probably where the Carignan grape got its name
- **Bierzo** — between Atlantic and continental; fresh Mencía and Godello from old vines on slate, classified by village and site
- **Valencia** — four sub-zones from the high Alto Turia to the low Moscatel area; Bobal, Monastrell and sweet fortified Moscatel
- **Jumilla** — hot and very dry; Monastrell holds over 70% of the vineyard
- **Yecla** — a one-town DO; ripe, low-yielding Monastrell on limestone
- **La Mancha** — a huge, flat, dry plateau; Airén, and Tempranillo (Cencibel), now Spain's most planted grape
- **Valdepeñas** — an enclave inside La Mancha; smooth, oak-aged Tempranillo under strict ageing rules
- **Montsant** — the ring of hills round Priorat; old Garnacha and Cariñena on llicorella, granite and limestone
- **Catalunya** — one DO for the whole of Catalonia, with many grapes and no minimum shares
- **Castilla y León** — one Vino de la Tierra (IGP) for the whole high northern plateau, drawn under Ribera del Duero, Rueda, Toro and Bierzo; long cold winters and late frosts; Tempranillo, Garnacha, Mencía and the local Prieto Picudo and Juan García; 'Roble' means three months in oak
- **Penedès (still wines)** — hills from the sea up to about 800 m; Xarel·lo, Macabeo and Parellada made as still wine, the same trio as Cava

Germany (7 regions) with its own map, Berlin as orientation marker, the Rhine and the Mosel, and the neighbouring countries drawn faintly:

- **Mosel** — Riesling on steep, south-facing slate above the river; cool, light, high-acid, off-dry to sweet; the Prädikat ladder from Kabinett to Trockenbeerenauslese and Eiswein
- **Rheingau** — Riesling where the Rhine turns west; warmer and drier, fuller dry wines and VDP Grosses Gewächs; Spätburgunder at Assmannshausen; botrytis sweet wines
- **Pfalz** — warm and dry in the rain shadow of the Haardt (the Vosges continued); riper dry Riesling, Grauburgunder, Weissburgunder, Spätburgunder, Dornfelder
- **Nahe** — sheltered by mountains; a patchwork of volcanic and sedimentary rocks gives very different Riesling from neighbouring sites
- **Rheinhessen** — Germany's largest region; warm and dry, with Silvaner, Müller-Thurgau and Riesling, and its top sites on the Rhine slopes
- **Baden** — Germany's warmest area; the Pinot family leads (Spätburgunder, Grauburgunder, Weissburgunder), and co-operatives are strong
- **Franken** — continental, along the Main; earthy Silvaner on limestone, in the flat, round Bocksbeutel bottle

Austria (3 regions) with its own map, Vienna as orientation marker and the Danube:

- **Niederösterreich** — Grüner Veltliner and Riesling along the Danube: Wachau, Kremstal, Kamptal, Wagram, Traisental and the Weinviertel; hot days and cold nights, primary rock terraces and loess; Steinfeder, Federspiel and Smaragd, and the DAC system
- **Burgenland** — warm, dry Pannonian climate; Zweigelt and Blaufränkisch (Mittelburgenland, Eisenberg, Leithaberg, Neusiedlersee); autumn mist off the shallow Neusiedler See brings noble rot and the sweet wines of Rust
- **Steiermark** — Austria's cool, hilly south; Sauvignon Blanc, Welschriesling and Morillon, Schilcher rosé from Blauer Wildbacher, and the Gebietswein–Ortswein–Riedenwein pyramid

Portugal (7 regions) with its own map, Lisbon as orientation marker, the Douro and the Tejo, and Spain drawn faintly:

- **Vinho Verde** — the wet, cool northwest; light, low-alcohol, high-acid whites from Alvarinho (best in Monção e Melgaço), Loureiro and Arinto; vines trained high on pergolas for air; granite soils
- **Douro** — terraced schist slopes along the river; Touriga Nacional, Touriga Franca and Tinta Roriz; Port (fortified with grape spirit, Ruby, Tawny, LBV, Vintage) and Douro table wine; Baixo Corgo wettest, Douro Superior hottest and driest
- **Alentejo** — the hot southern plain; soft, fruity Aragonez, Trincadeira and Alicante Bouschet, Antão Vaz and Arinto whites; cork oak, vinho de talha in clay amphorae, and eight DOC sub-regions
- **Dão** — a granite plateau ringed by mountains; Touriga Nacional and Encruzado, kept fresh by altitude
- **Bairrada** — cool and wet near the Atlantic; firm, tannic Baga on clay-limestone, and sparkling wine
- **Lisboa** — a cool, windy coast and a sheltered inland; ungrafted vines in the Colares sand, and over 100 permitted grapes
- **Madeira** — a volcanic Atlantic island, drawn in its own box on the Portugal map; vines on basalt terraces (poios) and low pergolas, watered by levadas; Tinta Negra plus Sercial, Verdelho, Boal and Malvasia, each tied by law to a sweetness; fortified with 96% spirit, then aged in heat by estufagem (up to 50 °C, three months at least) or canteiro (casks in warm lofts); Reserve 5 years, Special Reserve 10, Colheita and Frasqueira

Hungary (3 regions) with its own map, Budapest as orientation marker, the Danube and the Tisza:

- **Tokaj** — Furmint and Hárslevelű where the Bodrog meets the Tisza; river mist then dry sun brings noble rot; dry Furmint, Szamorodni, Aszú (at least 120 g/l of sugar, with the optional 5 and 6 puttonyos terms) and Eszencia; volcanic soils
- **Eger** — cool northern foothills of the Bükk; Egri Bikavér, "Bull's Blood", led by Kékfrankos, in three tiers (Classicus, Superior, Grand Superior), and the Egri Csillag white blend
- **Villány** — the warmest corner, in the far south; Cabernet Franc and Bordeaux-style reds on limestone and loess; Classicus, Premium and Super Premium tiers

Greece (3 regions) with its own map, Athens as orientation marker, Crete and the islands drawn in outline:

- **Santorini** — a hot, dry, windy volcanic island; Assyrtiko (at least 85% in dry PDO wines) from old ungrafted vines trained in low baskets (kouloura); Nykteri and the sweet Vinsanto
- **Naoussa** — the eastern slopes of Mount Vermio; Xinomavro, "acid black", high in acidity and tannin and often compared with Nebbiolo; red only under the PDO
- **Nemea** — the Peloponnese hills; Agiorgitiko, red only under the PDO, soft and plummy in the warm lowlands and fresher at altitude (the three altitude zones, about 200 to 850 metres, are informal)

New World (11 regions in 9 countries, one small map tile each) sharing one map:

- **California** — Napa Cabernet, Sonoma Pinot Noir and Zinfandel, Santa Barbara and Paso Robles, Central Valley volume; Pacific fog through gaps in the Coast Ranges decides the style, and an AVA is a place name, not a quality mark
- **Australia** — Barossa Shiraz from old ungrafted vines, Eden and Clare Riesling at altitude, Coonawarra Cabernet on terra rossa, Hunter Sémillon picked early to age, Margaret River and Yarra; Murray irrigation for volume; the GI system
- **New Zealand** — Marlborough Sauvignon Blanc from long sunny days and cool nights, Central Otago Pinot Noir at the world's southern limit, Hawke's Bay Syrah and Bordeaux blends on the Gimblett Gravels, Martinborough; screwcaps everywhere
- **South Africa** — Stellenbosch Cabernet and Bordeaux blends, Chenin Blanc as the most planted grape, Pinotage (Pinot Noir × Cinsault), the Benguela current and the Cape Doctor, Walker Bay and Elgin for cool-climate Pinot and Chardonnay, Swartland bush vines; Wine of Origin
- **Chile** — the Pacific (Humboldt current) and the Andes as the two coolers, Casablanca and San Antonio whites, Maipo Cabernet, Colchagua Carmenère (the Bordeaux grape mistaken for Merlot), Central Valley volume; ungrafted vines, no phylloxera
- **Argentina** — Mendoza Malbec at altitude (Luján de Cuyo, Uco Valley), desert climate irrigated by Andean meltwater, the zonda wind and hail, thick skins from strong sunlight, Torrontés from high-altitude Salta; Cabernet and Bonarda
- **Oregon** — Willamette Valley Pinot Noir behind the Coast Range rain shadow; Jory volcanic soil in the Dundee Hills, marine sediment and Laurelwood loess elsewhere
- **Washington** — Columbia Valley in the rain shadow of the Cascades, 6 to 8 inches of rain, irrigated desert on basalt, Missoula flood deposits and loess; Cabernet Sauvignon and Riesling lead
- **New York** — Finger Lakes Riesling and Cabernet Franc; the deep lakes keep winter cold from killing the vines
- **Ontario** — Niagara Peninsula between the escarpment and the lake, VQA labelling by area, and Icewine picked below -8 °C
- **British Columbia** — the Okanagan Valley in the rain shadow of the Coast Mountains; irrigated, with Icewine rules of its own

</details>

## How far to trust the facts

The region facts, grape profiles and quiz questions were first written from memory, and in October 2026 they were checked against real sources: WSET's own pages for the exam format, Wines of Greece, Vinea Wachau, the Châteauneuf-du-Pape, Rioja, Valpolicella, Prosecco and New Zealand Winegrowers sites, Wine Folly, Decanter and Wikipedia. That found real mistakes, which are fixed (for example that Tokaj dropped Aszúeszencia in 2013, and the Champagne lees ageing minimums).

It is not a substitute for your course book. Many official pages could not be read, so some points rest on secondary sources, and where sources disagreed the number was left out rather than guessed. Checked on 2026-11-19, mostly from secondary sources: Soave's basalt in the east and limestone in the west; Bolgheri's sandy-clay soils (from the Bolgheri DOC's own site); Elgin's shale and sandstone; and Coonawarra's distance from the sea, 80 to 100 km, which corrected a question that put it beside the ocean. Vin Santo's barrels are no longer called sealed, because no source confirmed it. Checked on 2026-11-19 from wine-press and wine-education sources: bush vines in Puglia do shade the fruit, and Stellenbosch has decomposed granite, sandstone ridges, some shale and alluvial valley floors. Checked on 2026-11-20 from the Naoussa and Nemea specifications filed in the EU's eAmbrosia register (the 2011 texts): a Reserve red needs two years, with at least 12 months in oak and 6 in bottle, and a Grande Reserve four years, with at least 18 months in oak and 18 in bottle. Later amendments may exist. The mock exam's 50 questions and 55% pass mark are WSET's published format; its 72-seconds-a-question clock is this app's own, because WSET gives two hours for the whole written paper and no time for the multiple-choice part alone.

Rías Baixas, Rueda and Cava were researched separately, from the rule books themselves where they could be read: the Rías Baixas DO's 2024 specification, Rueda's own site, and the Cava specification. Left out because the sources disagreed or could not be read: the Penedès altitude bands, how Corpinnat split from Cava, the exact Rueda tiers before the 2024 change, and Rueda's minimum alcohol (the DO's own pages give two figures).

Penedès (still wines) was built from the DO's own specification (version March 2026), except the Clàssic Penedès and Corpinnat points, which come from a wine-trade article and press reports; sources disagree on its top altitude (800 or 900 m), so the questions say "about 800 m", and on when the Clàssic Penedès name began (2013 or 2014), so that date is left out. Castilla y León's table wine is still missing because its rules could not be read.

The southern Rhône and Provence questions (fr-64 to fr-87) come from the INAO rule books for Châteauneuf-du-Pape, Gigondas, Tavel, Côtes du Rhône, Côtes de Provence, Coteaux d'Aix, Les Baux, Bandol and Cassis, read as the ministry's copies because the INAO site itself would not load. Two figures differ between sources and the rule book was followed: Bandol rosé needs 20% Mourvèdre, not 50%, and Côtes du Rhône-Villages needs 40% Grenache, not 50%. The Provence rosé share is about 90%, from the Provence wine board's figures for 2022 and 2023 (the rule book's older figure is 89%), and some newer rule-book versions (Lirac, Gigondas, Bandol) were not opened.

The Alsace, Beaujolais, Northern Rhône, Languedoc-Roussillon and Bordeaux questions (fr-88 to fr-112) come from the INAO rule books as the ministry publishes them. One common belief is wrong in them: the Beaujolais cru rule books allow machine harvesting. Checked later: the 1855 classification (the Bordeaux wine board's page), the 2022 Saint-Émilion classification with Figeac and Pavie as its only A estates (Decanter and other wine press), and Faugères' schist (its INAO description). Checked on 2026-11-20: Maury's dry wine is red only and joined the appellation in 2011 (the INAO's Maury page), and Colmar averages 595 mm of rain a year (Météo-France's 1991–2020 normal for Colmar-Meyenheim, read on Infoclimat; the Grand Est agriculture office also says under 600 mm). Crémant de Bordeaux is white or rosé only; the app asks nothing else about it.

The Amarone, Prosecco and South West questions (it-66 to it-70, fr-113 to fr-117) come from the rule books themselves (Amarone's 2023 text, the Prosecco DOC rules in English translation, and the ministry's copies of the Madiran and Monbazillac texts). The Mosel, Rheingau and Südsteiermark ones (de-47 to de-49, at-19 and at-20) come from the German Wine Institute's consumer site and the Südsteiermark DAC regulation as hosted by a blog, so they are the least firm of this batch. Not checked: the Prädikat must-weight table by region, the Rheingau Erstes Gewächs rules, Conegliano Valdobbiadene and Rive, Cahors and Bergerac in their rule books, and the current Jurançon and Gaillac texts (the ones read were older), so no question uses those.

The four British Columbia questions rest on the BC Wines of Marked Quality Regulation (B.C. Reg. 168/2018) and the BC Wine Authority's Icewine page. Two sources disagree on how much of a sub-region wine must come from the sub-region (85% or 95%), so no question asks it. The Villány rules found then were from a repealed decree, so nothing in the app is taken from that search. Lazio was redone on 2026-11-22 from the full Frascati DOC, Frascati Superiore DOCG and Cannellino di Frascati DOCG rule books (the ministry texts as amended to 2014, in AIS's copies). They describe a transitional Mediterranean climate with 820 to 1,010 mm of rain, vineyards at 70 to 500 m and volcanic pozzolana and tuff soils. Two earlier claims are not in them and were removed: sea breezes from the Tyrrhenian, and soils rich in potassium. Noble rot is mentioned only in Cannellino's history, so the app treats it as possible, not required.

The Verdicchio, Bierzo, Jumilla and Valdepeñas questions rest on rule books. Bierzo is the 2021 specification and Jumilla the 2025 one, both from the Spanish ministry. The Verdicchio and Valdepeñas texts are older copies (amended to 2011 and dated 2019). A 2026 EU notice changed the Castelli di Jesi rules, raising the minimum for new plantings to 2,700 vines a hectare, and the app now follows it. Own-rooted vines in Jumilla and the Valdepeñas 'Aloque' blend could not be confirmed, so no question uses them.

The Cariñena, Calatayud, Catalunya and Soave questions rest on rule books: Cariñena's 2025 order and Calatayud's 2024 order from the Aragon government, and Catalunya's April 2026 text from INCAVI, which may still change. The Soave texts are AIS copies of the ministry rule books, dated 2009 (Soave DOC), 2011 (Soave Superiore) and 2019 (Recioto di Soave), so newer amendments may exist. The Cariñena crianza and reserva month counts, any minimum Garnacha share could not be confirmed, so no question uses it; the town is only said to be where the Carignan grape probably got its name, because that could not be confirmed either.

The Cahors, Saussignac, Bergerac, Pécharmant, Frascati and Conegliano Valdobbiadene questions rest on full rule-book text: the Cahors cahier is the 2011 version, Saussignac 2017, Bergerac 2021 and Pécharmant 2018, and the Italian texts are AIS and 2018-translation copies, so later amendments may exist. The Cahors cahier never uses the name Auxerrois, so no question does. Terrace planting rules for Cahors do not exist in the cahier, the Cannellino di Frascati ageing minimum could not be confirmed, and the Rive minimum alcohol was unclear in the text, so none of those are asked.

The Mosel, Rías Baixas, Priorat and Rueda questions rest on rule books read in full: the Mosel product specification (a very recent consolidated text), the Rías Baixas pliego of July 2024, the Priorat pliego of November 2021 and Rueda revision 4 of July 2024. German federal law no longer holds the Prädikat must-weight table; each region's specification does, so the Mosel figures are from the Mosel's own text. The Rheingau figures were read but not used, because its Beerenauslese minimum is much higher than the Mosel's and could not be checked against a second source. Today's Rueda text no longer defines 'Rueda Verdejo' or 'Rueda Sauvignon' as wine names, so no question asks about them.

The Naoussa, Nemea, Eger, Bairrada, Dão and Ontario questions rest on official texts read in full, several of them old: Naoussa and Nemea are the 2011 Greek specifications, Bairrada the 2011 one (a 2023 amendment was not read), and Eger the 2020 amendment (a 2022 one was not read). Ontario is Regulation 406/00 in its July 2026 consolidation. The Dão rule books of 2013 and 2014 disagree on yields and on 'Nobre', and no legal minimum for Touriga Nacional was found, so no question asks about them. Bairrada's 50% Baga rule applies to its Clássico red in the 2011 text, and Nemea's written yield contradicts itself, so neither is asked.

The regions added later (Toro and Navarra, Calatayud and Cariñena, Bierzo, Valencia, Jumilla, Yecla, La Mancha, Valdepeñas, Montsant, Catalunya, Nahe, Rheinhessen, Baden, Franken, the extra Italian and Portuguese ones, and the extra New World ones) were each built from the official rule book or specification where it could be read, then every quiz question was checked a second time by a separate pass against the same kind of source. That second pass found a few real mistakes, now fixed: the Franconian "fränkisch trocken" sugar limit is 4 g/L, not 5, and the sub-zones of Colli Orientali del Friuli are Cialla plus four named for a grape and a village. Anything it could not confirm was reworded, softened or dropped. The weakest spots are the Dão, Bairrada and Lazio regions and the Oregon, Washington, Finger Lakes, Ontario and British Columbia ones, where the official pages would not load and a wine-reference site or Wikipedia stands in. The rule is simple: a number is only in the app if a page said it.

Fortified wines were researched in November 2026, from the rule books where they could be read. Port rests on the IVDP's own pages and the 2008 Port regulation; Madeira on Portarias 38 and 39 of 2015, read in an English translation; Sherry on the Jerez and Manzanilla specifications as consolidated in May 2026; the Vins Doux Naturels on the Banyuls, Maury, Rivesaltes, Rasteau and Muscat de Beaumes-de-Venise rule books; Marsala on its DOC rules as amended to 2014; Rutherglen on the Winemakers of Rutherglen's pages. That found three mistakes, now fixed: Amontillado needs 16% alcohol, not 17%; the spirit added to a Vin Doux Naturel is 5 to 10% of the must counted as pure alcohol; and a Sherry no longer has to be fortified if it reaches its strength naturally. Left out because sources disagree: the exact bottling deadlines for Vintage Port and LBV, the Douro vineyard grades, Tinta Negra's share of Madeira's vineyards, Madeira's sweetness in grams per litre (its rules use degrees Baumé), the Classic and Grand ages for Rutherglen, and Marsala Fine's minimum alcohol. Banyuls Grand Cru rests on the INAO's summary page, not its rule book, and Muscat de Rivesaltes on a summary of its EU file. The aroma words for the Madeira grapes are general Madeira tasting words, not checked grape by grape.

The Health topic (social and health issues, part of learning outcome 5) was added the same day. WSET's own pages give no units or guideline figures, so its points come from health authorities: the World Health Organization's alcohol fact sheet (June 2024), the UK Chief Medical Officers' 2016 guidelines, the NHS, the US CDC, the US Dietary Guidelines for 2025 to 2030 and the Licensing Act 2003. The US guidance changed in January 2026: the old 'two drinks a day for men, one for women' is no longer in the guidelines, so the app does not teach it.

The Principles tab was researched on 2026-11-27. Its outline follows WSET's Level 3 specification (Issue 2, 2022, read in full; no newer issue is published), and its points come from WSET's own Level 2 session plans and blog, the EU wine regulations 1308/2013 and 2019/33 (as adopted; later amendments may exist), the US federal label rules, Wine Australia, the Australian Wine Research Institute, Penn State and New Mexico State extension guides, GuildSomm and Wine Folly. Points the research could not confirm were left out: the exact Winkler heat-summation bands (sources disagree), a single figure for red fermentation temperature (sources give about 20 °C to the low 30s, so the tab says so), soil effects beyond the specification's own headings, and biodynamic detail. The tasting grid is described, not copied, because WSET allows it to be reproduced only with written permission; the grid itself prints only two conclusions (quality and readiness), so BLIC is labelled as common teaching.

On 2026-11-25 the grape pairs behind *Tell them apart* were checked by a separate pass against WSET-level descriptions. Three grape profiles were corrected: Baga's 'bell pepper' became 'damson' (Decanter's guide to Baga names violets, raspberry, damson and blackcurrant, and green pepper is Cabernet Sauvignon's marker); 'brioche' was taken out of Pinot Meunier, since it comes from ageing on the lees, not the grape; and Trajadura's acidity is now low, as Jancis Robinson describes it. Related aroma words (nuts and almond, spice and pepper, orange blossom and floral) now count as one smell, so a pair is never told apart by wording alone.

All 124 grape profiles were then checked the same way, reds and whites by two separate passes. No body, acidity or tannin setting was found wrong; seven small fixes followed. Aromas that come from winemaking rather than the grape were removed where the notes did not explain them: butter from Antão Vaz (now tangerine peel, after Winetraveler's profile) and cedar from Alicante Bouschet. Vernaccia is now Tuscany's best-known white and only white DOCG, not its main one, since Trebbiano Toscano is more widely planted; Riesling is 'rarely given new oak', since large old casks are traditional on the Mosel; Kerner ripens a little before Riesling (Wines of Germany); Refosco Nostrano was dropped as a Refosco alias, being a different grape (Decanter); and the Muscat notes now say the profile covers both Muscat Blanc à Petits Grains and Muscat of Alexandria, which Spain and Portugal call Moscatel.

On 2026-11-24 the 122 questions added from 2026-11-20 to 2026-11-23 were checked again by a separate pass: the region questions against their region notes, and the service and food questions against WSET's own pages and the Sherry and Port regulators. It found no wrong answers and nine weak spots, all fixed: the buttery note in Meursault is now put down to malolactic conversion, not lees stirring; Ribera del Duero no longer promises that only fully ripe fruit is picked; an unchecked Frascati claim was dropped; two Port questions now say 'of these four', since the regulator serves white and rosé Port cooler and aged Tawny keeps longer once open; and four explanations now name the source they really come from (WSET's wine-myths blog, WSET's sparkling-wine guide, or Wine Folly).

Service and food were researched on 2026-11-22. Serving temperatures, storage, opened wine, decanting and faults rest on WSET's own Level 2 and Level 3 specifications and its knowledge-centre blog (2022 to 2024), the Sherry and Port regulators' serving pages for the fortified wines, the Australian Wine Research Institute for fault smells, and Wine Folly for glass shapes and opening sparkling wine. WSET gives serving temperatures as words (well chilled, chilled, lightly chilled, room temperature), and its blog gives about 10–13 °C for full-bodied whites and 15–18 °C for reds; other figures are left out because WSET's own table could not be read. WSET's food-and-wine table is in its paid textbook, so the effect of each food part on a wine comes from study material that agrees with it (Brainscape's WSET decks and a Decanter article on WSET food matching); the one effect WSET itself confirms in a public document is that umami does not make wine seem sweeter or fruitier. Two points are left out because sources disagree or could not be read: how long to stand a bottle before decanting, and whether salty blue cheese with sweet wine is WSET's own example.

Sparkling wines were researched in November 2026, from the rule books where they could be read: the Champagne cahier des charges (2014 text; a 2026 revision could not be opened), the Crémant de Loire, Crémant de Limoux and Vouvray cahiers, the EU rules for sparkling wine terms and sweetness, the Comité Champagne's own sheets, the Prosecco DOC, Asolo and Franciacorta rule books, the 2026 EU text for Asti, the DO Cava's guide to its 2022 rules, German wine law for Winzersekt, and the Austrian Wine pages for Sekt g.U. That found three mistakes, now fixed: a vintage Champagne must wait 36 months from tirage before sale, but its lees minimum is 12 months, as for non-vintage; the 50% Chardonnay rule for Crémant de Limoux is a planting rule, and in the wine itself Chardonnay must be at least 30%; and Cava Reserva needs 18 months on the lees since January 2022 (15 before). Left out because sources disagree: the time Austria's Große Reserve must spend on the lees (30 or 36 months), the year Cap Classique moved to 12 months, Asti's and Moscato d'Asti's pressures, Satèn's sugar, and the Crémant de Bourgogne base rule. These rest on secondary sources: the Conegliano Valdobbiadene, Trento DOC and Crémant d'Alsace and Bourgogne points, Riesling's share of German Sekt, Tasmania, Cap Classique, and the Champagne houses in California. The transfer method and carbonation link to no region, because no region in the app is a checked example of either.

The questions added on 2026-11-03 for the thinnest regions rest on: the US federal labelling rules (27 CFR 4.23 and 4.25) for New York; Oregon's own labelling rules (OAR 845-010-0915 and 0920); Argentina's wine law, Ley 25.163; the DO rule books for Yecla, Calatayud, La Mancha, Montsant (an amendment still being approved in July 2026), Ribera del Duero and Valencia; the Italian rule books for Abruzzo, Torgiano and Orvieto; Portarias 333/2016 and 246/2014 for Vinho Verde and the Dão; and Wines of Greece for Nemea. The Burgundy, Rheingau, Pfalz, Franken, Burgenland and Villány questions were first written from secondary sources, because the official pages would not load. A second pass on 2026-11-04 confirmed the Rheingau and Pfalz ones from the German Wine Institute's own region pages, the count of Burgundy's 84 appellations from the Burgundy wine board's key figures, and two Villány ones from Villány's own rule book (version 5). It also found three mistakes, now fixed: Eisenberg DAC dates from 2010, not 2009; Villány's German settlers came from the 1740s, not 1720; and under the state farms Villány's wine did not vanish, Portugieser replaced Kadarka. The Franken, Burgenland, other Burgundy and other Villány questions still rest on secondary sources, so check them against your course book. Seneca Lake, Avesso in Baião, Loureiro's districts, Antão Vaz in Vidigueira and the Dão's rivers are also secondary, and the Alentejo talha rule rests on a 2026 notice seen only in excerpts. One mistake was fixed on the way: Ribera del Duero has made white wines (at least 75% Albillo Mayor) and rosados since 2019.

The exam format is from WSET's own Level 3 specification (2022, Issue 2), read in full. The theory paper is two hours, closed book, in two parts: 50 multiple-choice questions at one mark each, and four written questions of 25 marks each. Each part needs at least 55% on its own. The tasting paper is two still wines, tasted blind in 30 minutes, using the Level 3 Systematic Approach to Tasting. WSET's guidance on the words written questions use (identify, describe, explain) comes from its own study blog; it publishes no rule for how many marks a point earns.

The questions added on 2026-11-04 rest mostly on rule books read in full: Rioja's DOCa specification, the Vino Nobile di Montepulciano, Ramandolo, Picolit, Cesanese del Piglio and Cònero rule books, the Quarts de Chaume cahier, the Tokaj and Egri Csillag specifications, the Bierzo, Cariñena, Catalunya, Jumilla and Valdepeñas pliegos, EU Reg. 2019/33 and the German wine regulation for the Bocksbeutel, Wines of Greece, and the Washington, US federal, British Columbia, New Zealand and Ontario rules. Secondary: Franciacorta Riserva, Frascati's DOC date, Lagrein Kretzer, Santorini Vinsanto, the Nahe's founding, and the Steiermark DACs (seen only in search results, because the Austrian law site would not load). Fixed on the way: Naoussa's slopes face south-east, at 150 to 400 m; the Ora wind claim for Alto Adige was dropped; Egri Csillag is a PDO of its own; the Bocksbeutel is shared with parts of Baden; Rosalia is a Burgenland DAC; and Jumilla's sweet wine and its fortified vino de licor are two types.

Castilla y León (added 2026-11-04) is built from its own rule book, PGI-ES-A0948, read in full from the Spanish ministry's copy. That copy is a proposed revision of 2020 that updated the grape list, and whether it was adopted unchanged could not be confirmed, so check the details against your course book. Its map shape is a rough outline of the region's borders.

The grape profiles for Prieto Picudo, Juan García and Albillo Real (added 2026-11-04) rest on Guía Peñín, Spain's trade body ICEX, the Toro DO and a winery page, because the grape reference sites would not load. Their aroma words and notes are sourced, but some body, acidity and tannin levels are a judgement where no source states one (Prieto Picudo's body, Juan García's body and acidity, Albillo Real's body and acidity), so Taste mode's marking for these three grapes is less firm than for the others.

On 2026-11-05 Alsace, Ribera del Duero, Yecla, Valdepeñas, Priorat, Cava, Calatayud, Cariñena, Jumilla, Naoussa and New York were given more places, so every region has at least two to zoom into and to be asked about in the map drill. On 2026-11-11 ten more regions (the southern Rhône, Umbria, Friuli, Catalunya, Sherry, Toro, Yecla, Villány, Nemea and Ontario) gained towns the same way, so every region now has at least three. The positions come from OpenStreetMap; the choice of towns follows each DO's list of municipalities or its best-known wine villages. The same day the Seneca Lake question was confirmed from the US regulator's 2003 ruling that created the Seneca Lake AVA, and a New Zealand label question was rewritten, because its answer (one 85% covering grape, year and place together) had no source behind it; New Zealand's own guidance only says each claim needs 85%.

On 2026-11-11 more of the secondary-source questions were checked against official pages, this time in a real browser: UNESCO's own listing confirms the 1,247 Climats of Burgundy and the 2015 listing (and corrected where they run: south of Dijon to Maranges); the Burgundy wine board's figures confirm Grand Cru at under 2% of production, though its documents count regional appellations differently (7 or 23), so that number was taken out of the question; Wines of Greece confirms the Santorini grape shares (85% Assyrtiko for the dry wine, 51% for the sweet) and that Vinsanto grapes are sun-dried; and the German Wine Institute confirms Franken's size (6,040 hectares in 2025). Austria's law site asks visitors to prove they are not a robot, so the Burgenland questions remain on secondary sources.

On 2026-11-16 the 120 questions added from 13 to 15 November were checked against rule books and official pages. About 95 held up. Five were wrong and are fixed: Franciacorta's yield limit is 10 tonnes a hectare, not 12; Castelli di Jesi now needs 2,700 vines a hectare for new plantings; Zweigelt is Austria's most planted red, but not Burgenland's; Franken's soils are mostly Triassic, not all; and Moscatel de Valencia must be made from Moscatel de Alejandría. The Colares ageing question was removed, because no official source for its rule could be found. About a dozen explanations were softened where sources said less than the app did.

The same day the notes for all 77 regions were checked, about 490 hard facts in all, and about 455 held up. Fixed: a Toro red needs at least 75% Tinta de Toro, not 85% (the EU's 2024 summary of the Toro rules); Baden's cooperative members farm about two-thirds of the vineyard, not 85%; Tokaj's 1737 decree closed the district, while ranking the vineyards ran from 1730 to 1772; Tempranillo passed Airén in Spain's July 2021 survey; only red Collio Riserva needs time in wood; Asti's Rosé is the only 2026 change; a Navarra Rosado Tradición has a colour range, not a higher alcohol minimum; and Rías Baixas now uses 2025 figures. An unsourced claim about how fast grapes ripen on the Kaiserstuhl was dropped. Sherry's 2026 change, lowering Fino's minimum strength from 15% to 14%, was confirmed on 2026-11-19 in the EU's official journal (C/2026/4549) and the Andalusian government's gazette, and the app uses it.

A list of which regions the WSET Level 3 specification names, and which of them the app has, is in [docs/COVERAGE.md](docs/COVERAGE.md).

## Tech Stack

- **React 19** draws the screens.
- **Vite** builds the site.
- **The map is drawn by hand** from real latitude and longitude, not with a map library.
- **GitHub Pages** hosts it, and every change to `main` is tested and published automatically.
- **Each tab loads when first opened**, so the home page needs about 141 KB (compressed; the world map follows just after), and a small offline worker saves the whole app for use with no connection.
- **No outside design kits**: every button and panel is the app's own.

## Keeping your progress

Your quiz record and tasting results live in the browser you are using and nowhere else.
Clearing the browser's site data, or opening the tool on another phone or laptop, starts
you from nothing. At the foot of the page, **Save progress file** downloads everything (quiz record, tasting results, study days, exam date and the revision cards you knew) as
one small file, and **Restore from file** loads it back. Restoring says what is in the file
and asks first. It adds to what is already there and keeps the more recent answer for any
question in both, so restoring the same file twice changes nothing, and a file that is not a
backup, or is damaged, is refused. **Clear progress** and **Clear results** need a second click. The mock exam and the map drill save nothing at all: they are practice, and the only thing they read is your quiz record, to build the *Missed before* and *Not yet seen* papers.

## Privacy

Nothing you do in the app is sent anywhere: your answers, results and study days stay in your browser. The one outside request is for the two typefaces, which come from Google Fonts. The offline copy keeps them so they work with no connection, and when you are online it still checks Google for a newer copy.

## Offline, and on your phone

After your first visit the whole app is saved in your browser, so it opens and works with no connection: every tab, every quiz question and every diagram. On a phone, use your browser's *Add to Home Screen* (Safari: the share button; Chrome: the menu) and it opens full-screen with its own icon. When a new version is published, the next visit online picks it up.

## Links to a tab

Each tab has its own address, so it can be bookmarked or shared: add `#explore`, `#connect`, `#quiz`, `#taste`, `#exam`, `#drill`, `#styles`, `#principles` or `#written` to the end (the plain address opens the home page). A Principles topic has its own address too: `#principles/climate`, `#principles/viticulture`, `#principles/winemaking`, `#principles/law`, and so on; so does every region (`#explore/mosel`), the revision sheet (`#principles/revise`), a Styles family (`#styles/sparkling`), and a single diagram, as in [#principles/climate/fig-altitude](https://pkusch.github.io/terroir-study/#principles/climate/fig-altitude), as in [pkusch.github.io/terroir-study/#written](https://pkusch.github.io/terroir-study/#written). The address and the browser's tab title change as you move between tabs.

## Keyboard and screen readers

You can study without a mouse. Tab moves between the map regions and buttons, and
Enter or Space picks one. In the quiz, 1 to 4 answer, Enter moves on, and D opens the diagram that explains the answer. In the revision sheet's *Test me*, Space shows the line, then 1 if you knew it and 2 if not. Clickable parts of diagrams show a gold outline when reached with Tab. In a mock exam, 1 to 4 pick an answer (press again to clear it) and the left and right arrows move between questions. In the map drill, 1 to 4 answer *Name it* and Enter moves on. *Find it* and *Place it* need a mouse or a finger, because a keyboard cannot point at a spot on a map. Selected buttons say so out loud, the quiz says "Correct" or
gives the right answer in words as well as colour, and animation switches off if your
device is set to reduce motion. During a map quiz the region names are kept from screen
readers, because the name is the answer.

## Run Locally

You need Node 22 or newer.

```bash
git clone https://github.com/PKusch/terroir-study.git
cd terroir-study
npm install
npm run dev     # the app at http://localhost:5173/terroir-study/
npm run check   # the tests and checks that run before each publish
```

## Roadmap

- [x] Italy (Piedmont, Tuscany, Veneto, Southern Italy, Abruzzo, Marche, Umbria, Lazio, Friuli-Venezia Giulia, Trentino-Alto Adige, Franciacorta)
- [x] Spain (Rioja, Ribera del Duero, Priorat, Sherry, Rías Baixas, Rueda, Cava, Penedès, Toro, Navarra, Calatayud, Cariñena, Bierzo, Valencia, Jumilla, Yecla, La Mancha, Valdepeñas, Montsant, Catalunya, Castilla y León)
- [x] Germany (Mosel, Rheingau, Pfalz, Nahe, Rheinhessen, Baden, Franken)
- [x] Austria (Niederösterreich, Burgenland, Steiermark)
- [x] Portugal (Vinho Verde, Douro, Alentejo, Dão, Bairrada, Lisboa, Madeira)
- [x] Hungary (Tokaj, Eger, Villány)
- [x] Greece (Santorini, Naoussa, Nemea)
- [x] New World (California, Australia, New Zealand, South Africa, Chile, Argentina, Oregon, Washington, New York, Ontario, British Columbia)
- [x] Expand quiz bank to 50+ questions (1395: 408 France, 175 Italy, 320 Spain, 106 Germany, 45 Austria, 98 Portugal, 44 Hungary, 44 Greece, 155 New World; 1294 of them multiple choice)
- [x] Spaced repetition algorithm for quiz mode
- [x] Grape variety profiles with tasting descriptors (124 grapes)
- [x] Systematic Approach to Tasting (SAT) practice mode (Taste mode: structure and aromas marked against the grape profiles)
- [x] Progress tracking and weak-area identification
- [x] Map drill: find it, name it and place it, with a round score and a study list
- [x] Mock exam mode: timed multiple-choice paper, shuffled options, 55% pass mark, results by country and a review of every miss
- [x] Facts fact-checked against sources, with the gaps listed above; where a question rests on one version of a rule book, a small *Source* line under its explanation says which
- [x] Second fact-check, November 2026: the newest questions and every region's notes checked again against rule books
- [x] Last open facts closed, 2026-11-20: Greek Reserve ageing, Maury, Colmar's rainfall, Crémant de Bordeaux
- [x] Clearer explanations, 2026-12-08 and 09: 23 quiz answers whose explanation only repeated the question now teach a fact from the region's checked notes
- [x] More why questions, 2026-11-20 to 2026-11-24: 87 reasoning questions for the regions that leaned most on recall
- [x] Service and food, 2026-11-22: serving, storing, faults and food pairing as Styles cards, plus 40 quiz questions with their own filter
- [x] Spot the errors, 2026-11-22: a tasting-note drill built on WSET's list of wording mistakes that lose marks
- [x] Full 25-mark written question, 2026-11-22: parts with marks in the shape of WSET's sample paper, ending in service or food, with a model answer
- [x] Full theory paper, 2026-11-22: 50 multiple-choice and four written questions under one two-hour clock, each part judged on its own at 55%
- [x] Recall it, 2026-11-22: a map drill where you type the name of the region lit up, with no options
- [x] Study plan, 2026-11-22: a study streak, an exam-date countdown and a daily target for new questions on the Quiz tab
- [x] Weak-spot map, 2026-11-25: regions shaded by your quiz accuracy, and a quiz on one region at a time
- [x] Tell them apart, 2026-11-25: a drill on pairs of grapes that are easy to confuse
- [x] Home page and Principles, 2026-11-27: a world map, every region, the syllabus laid out like WSET's specification, and sourced topics on tasting, climate, viticulture, winemaking, wine law and price
- [x] Social and health issues, 2026-11-27: the Health topic in Principles, with a units calculator
- [x] Diagrams, 2026-11-28 and 29: every Principles topic and every Styles family explained in pictures, most of them interactive, each with its sources and checked by a second reviewer
- [x] Vineyard, Winery and Law quizzes, 2026-11-27 to 29: 144 questions on viticulture, winemaking and wine law, each with its own filter and a button at the end of its page
- [x] Faster first load, 2026-11-29 and 30: each tab is downloaded when first opened, so the home page needs about a third of what it did (164 KB instead of 480 KB, compressed; it had crept back to 229 KB by December and is about 141 KB since 7 December, with a 160 KB budget checked on every publish)
- [x] Works offline and installs on a phone, 2026-11-30; a preview picture for shared links and a sitemap, 2026-12-02
- [x] Visual learning, 2026-12-05: untimed multiple choice beside the diagram that explains each question, in the mock exam tab
- [x] Answers link to diagrams, and a revision sheet, 2026-12-01: quiz and mock-exam answers open the diagram that explains them (now including service, sparkling and fortified questions); all 59 lines to remember on one page you can print, or test yourself on as cards (one page at a time, or just the diagrams behind the quiz answers you get wrong, with keys, counted in your study streak)
- [x] Diagram index on the home page, 2026-11-30: all 59 diagrams, each one click away, a diagram of the day, and 49 regions linked both ways to the diagrams that explain them
- [x] Sub-region drill-down maps (Zoom into any region: 439 places marked across 77 regions)
- [x] Fortified wines: Madeira as its own region, Port, Sherry, the Vins Doux Naturels, Marsala and Rutherglen Muscat, with a *Fortified* filter in the quiz and the mock exam
- [x] Sparkling wines: Franciacorta as its own region, Champagne, the Crémants, Cava, Prosecco, Asti, Trento, Sekt and Cap Classique, with a *Sparkling* filter in the quiz and the mock exam
- [x] Styles tab: the sparkling methods and the fortified wines side by side
- [x] Written-answer practice: a question per region with WSET's command words, and a self-check against the region's notes
- [x] Written practice can be limited to one kind of question
- [x] More questions for the thinnest regions: every region has at least thirteen (raised from nine step by step, 2026-11-13 to 2026-11-18)

## About

Built by someone actively studying for WSET Level 3 who got frustrated with existing tools. This is the app I needed but couldn't find.

## Tests

```bash
npm test
```

290 tests cover the pure logic with no browser needed: progress and spacing, the taste marker, backups, summaries, the map maths, the region and quiz data (every question points at a real region, explanations teach rather than cite their rule book, every place lands on its region, every grape has a profile), the mock exam (building, shuffling, the real paper's mix of 8, 28, 5, 5 and 4, fixed papers, marking against the pass mark and by part of the syllabus), the map drill (rounds, placing a click, scoring), the diagrams (every one has its idea and a line to remember, every link points at a real diagram, the revision sheet is current), the offline worker, readable text contrast, the phone layouts (Taste tools first, the quiz map only when needed, region notes scrolled into view), and that no file imports a name it never uses.

## License

MIT

The world map uses country outlines from [Natural Earth](https://www.naturalearthdata.com/) (public domain), as packaged by [world-atlas](https://github.com/topojson/world-atlas) (copyright Michael Bostock, ISC licence). This app is independent of WSET and not endorsed by it. WSET's Systematic Approach to Tasting may only be reproduced with WSET's written permission, so the app describes it in its own words and links to WSET's own grid.
