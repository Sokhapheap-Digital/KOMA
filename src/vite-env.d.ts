/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Backend origin, e.g. https://koma-backend-xcek.onrender.com (no trailing /api/v1). */
  readonly VITE_API_URL?: string;
  /** Telegram bot used by the login widget and reminder deep links (without @). */
  readonly VITE_TELEGRAM_BOT_USERNAME?: string;
}
