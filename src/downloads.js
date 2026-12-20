// Screens, maps and diagrams are downloaded the first time they are opened.
// When one of those downloads fails, each browser words the error its own way.
// Trying again on the spot does not help, because the failure is remembered;
// reloading the page does.
const WORDING = /dynamically imported module|importing a module script failed|unable to preload css|ChunkLoadError/i;

export const isDownloadError = (error) => WORDING.test(`${error?.name ?? ""} ${error?.message ?? ""}`);
