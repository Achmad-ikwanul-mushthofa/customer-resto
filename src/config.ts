// ==========================================
// ALAMAT BACKEND
// Diisi lewat environment variable Vite (file .env lokal atau dashboard Vercel).
// Kalau kosong, otomatis memakai backend lokal di port 3000.
// ==========================================

const stripSlash = (url: string) => url.replace(/\/+$/, "");

export const API_BASE_URL = stripSlash(
  import.meta.env.VITE_API_URL || "http://localhost:3000",
);

export const SOCKET_URL = stripSlash(
  import.meta.env.VITE_SOCKET_URL || API_BASE_URL,
);
