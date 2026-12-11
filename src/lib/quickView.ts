/** Open the 60-second summary from anywhere in the app. */
export const QUICK_VIEW_EVENT = "open-quick-view";
export const openQuickView = () => window.dispatchEvent(new Event(QUICK_VIEW_EVENT));
