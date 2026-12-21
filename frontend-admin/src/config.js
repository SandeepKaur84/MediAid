// Production (single Render service): API on the same site. Development: local API server.
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "/api" : "http://localhost:5000/api");
