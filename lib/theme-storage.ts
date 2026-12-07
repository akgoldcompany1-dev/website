/**
 * Shared between the pre-paint inline script in the server layout and the
 * client theme provider. Keep this module free of "use client" so the server
 * can read the constant instead of receiving a client reference.
 */
export const THEME_STORAGE_KEY = "akgold-theme";
