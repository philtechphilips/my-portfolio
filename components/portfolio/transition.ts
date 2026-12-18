/**
 * The prototype's 0.4 second dissolve between pages, and the small memory of
 * where the visitor has been that the loader and the back link need.
 */
export const visit: { path: string | null; from: string | null; y: number; returning: boolean } = {
  path: null,
  from: null,
  /** Home page scroll position when the visitor left it, and whether they are on the way back to it. */
  y: 0,
  returning: false,
};

let settle: (() => void) | null = null;

/** Called once a new route is on screen. */
export function arrive(path: string) {
  const restore = path === '/' && visit.path !== path && visit.returning;
  if (visit.path !== path) {
    visit.from = visit.path;
    visit.path = path;
    visit.returning = false;
  }
  const done = () => {
    settle?.();
    settle = null;
  };
  if (!restore) {
    done();
    return;
  }
  // With a section in the address the browser jumps to that section just after
  // this, so the position is set again before the fade begins.
  const top = visit.y;
  window.scrollTo({ top, behavior: 'instant' });
  setTimeout(() => {
    window.scrollTo({ top, behavior: 'instant' });
    done();
  }, 30);
}

/** Runs a route change behind a cross-fade, or plainly where that is unsupported. */
export function dissolve(navigate: () => void) {
  // Not in this TypeScript version's DOM types yet.
  const doc = document as Document & { startViewTransition?: (update: () => Promise<void>) => void };
  if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    navigate();
    return;
  }
  // The next page's own reveal waits for the fade to finish.
  document.documentElement.style.setProperty('--enter', '0.4s');
  doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        settle = resolve;
        // Never leave the page frozen if the route is slow to arrive.
        setTimeout(resolve, 1500);
        navigate();
      }),
  );
}
