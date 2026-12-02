// A diagram's line to remember, by its title (from the revision sheet data).
import { REMEMBER } from "./remember.js";

const BY_TITLE = Object.fromEntries(REMEMBER.flatMap((p) => p.lines));
export const rememberFor = (title) => BY_TITLE[title] ?? null;
