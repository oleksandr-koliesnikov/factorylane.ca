// Original guides and comparisons released on the approved September 7 launch.
// These are the exact explanatory content URLs classified as articles in the
// December 20 Ahrefs audit; commercial, product, preview and service pages
// do not inherit Article markup. Dates are recorded only with release evidence.
// Cloudflare Pages build 1ab4b019df39 completed 2026-09-07T15:52:24Z.
// Source guide content existed before launch; later changes to metadata do not
// change the substantive article date.
const originalGuidePaths = new Set([
  "/resources/care-guide/",
  "/windows/low-rise-condos/",
  "/resources/buying-guide/",
  "/resources/glossary/",
  "/compare/bay-vs-bow/",
  "/resources/condensation/",
  "/compare/classic-vs-slim-profile/",
  "/compare/steel-vs-fiberglass/",
  "/compare/retrofit-vs-full-frame/",
  "/compare/double-vs-triple-pane/",
  "/compare/vinyl-vs-aluminum/",
  "/compare/casement-vs-awning/",
  "/compare/sliding-vs-casement/",
  "/compare/single-hung-vs-double-hung/",
  "/compare/picture-vs-fixed-casement/",
  "/compare/sliding-vs-garden-doors/",
]);

export function guidePublicationDate(path: string) {
  return originalGuidePaths.has(path) ? "2026-09-07" : undefined;
}
