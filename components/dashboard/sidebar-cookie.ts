// Read by the layout so the sidebar opens at the right width on first paint.
export const SIDEBAR_COOKIE = "sidebar-collapsed";

/** Keeps a choice on this device, where the server finds it next time. */
export function remember(cookie: string, value: string) {
  document.cookie = `${cookie}=${value}; path=/dashboard; max-age=31536000; samesite=lax`;
}
