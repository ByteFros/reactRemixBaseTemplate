export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  API_TIMEOUT: 30000,
  TOKEN_KEY: "auth_token",
  REFRESH_TOKEN_KEY: "refresh_token",
} as const;
