/**
 * Single source of truth for the product's name and voice.
 * Renaming the product = editing this file only.
 */
export const BRAND = {
  name: import.meta.env.VITE_HAVEN_INDEPENDENT === "true" ? "HAVEN" : "LifeOS",
  isWorkingName: import.meta.env.VITE_HAVEN_INDEPENDENT !== "true",
  promise: import.meta.env.VITE_HAVEN_INDEPENDENT === "true" ? "The Art & Science of Rebuilding Your Life" : "Your life. Organized. Prioritized. Remembered.",
  philosophy:
    "You shouldn't have to organize yourself before the app can help.",
  assistantName: "Genius",
};

export const STORAGE_KEYS = {
  theme: "lifeos-theme",
  captureDraft: "lifeos-capture-draft",
  navPrefs: "lifeos-nav-prefs",
};