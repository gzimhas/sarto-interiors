/**
 * Choices made on the way to the enquiry (rooms kept in the tour, position in
 * the showroom, fit-out variant). They live in the session storage of this
 * browser tab only: going back does not lose them, closing the tab does.
 */
export const TOUR_KEY = "sarto-tour";
export const VARIANT_KEY = "sarto-variant";
/** Fired on window whenever the rooms kept in the tour change. */
export const KEPT_EVENT = "sarto-kept";

export function recall<T>(key: string): T | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function remember(key: string, value: unknown) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Private mode or blocked storage: the page works without it. */
  }
}

export function forget(key: string) {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    /* see above */
  }
}
