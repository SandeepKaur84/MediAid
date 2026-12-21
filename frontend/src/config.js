// Where the API and staff panel live.
// Production (single Render service): same site, so relative paths work.
// Development: the separate local dev servers.
// Either can be overridden with VITE_API_URL / VITE_ADMIN_URL.
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "/api" : "http://localhost:5000/api");
export const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || (import.meta.env.PROD ? "/staff/" : "http://localhost:5174/");
