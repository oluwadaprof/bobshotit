const STORAGE_KEY = 'bob-shotit:calm';
const listeners = new Set<() => void>();

const readChoice = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const saveChoice = (isCalm: boolean) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(isCalm));
  } catch {
    // Private windows may refuse storage; the choice still holds for this visit.
  }
};

const devicePrefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True when the visitor, or their device, has asked for less motion. */
export const isCalm = () => document.documentElement.hasAttribute('data-calm');

export const setCalm = (next: boolean) => {
  document.documentElement.toggleAttribute('data-calm', next);
  saveChoice(next);
  listeners.forEach((listener) => listener());
};

export const subscribeToCalm = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** The visitor's own choice wins over the device setting. */
export const initMotion = () => {
  const choice = readChoice();
  const isCalmNow = choice === null ? devicePrefersCalm() : choice === 'true';
  document.documentElement.toggleAttribute('data-calm', isCalmNow);
};
