// ==========================================
// ALAMAT BACKEND
// Diisi lewat environment variable Vite (file .env lokal atau dashboard Vercel).
// Kalau kosong, otomatis memakai backend lokal di port 3000.
// ==========================================

// trim(): nilai yang ditempel ke dashboard hosting sering ikut membawa spasi/Tab.
const stripSlash = (url: string) => url.trim().replace(/\/+$/, "");

export const API_BASE_URL = stripSlash(
  import.meta.env.VITE_API_URL || "http://localhost:3000",
);

export const SOCKET_URL = stripSlash(
  import.meta.env.VITE_SOCKET_URL || API_BASE_URL,
);

// Socket.IO hanya jalan kalau backend berjalan sebagai server biasa (lokal).
// Di Vercel isi VITE_USE_SOCKET=false, halaman lalu memakai refresh berkala.
export const USE_SOCKET =
  String(import.meta.env.VITE_USE_SOCKET ?? "").trim().toLowerCase() !== "false";
