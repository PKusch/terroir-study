// The id a diagram's card gets from its title, so a link can jump to it
// ("#principles/climate/fig-..."). Its own file, so the home page can build
// links without loading the diagram cards.
export const figureId = (title) => "fig-" + title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
