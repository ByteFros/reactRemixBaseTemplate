import { ENV } from "~/shared/lib/config/env";

export class TokenService {
  static getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(ENV.TOKEN_KEY);
  }

  static setToken(token: string): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(ENV.TOKEN_KEY, token);
  }

  static removeToken(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(ENV.TOKEN_KEY);
  }

  static getRefreshToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(ENV.REFRESH_TOKEN_KEY);
  }

  static setRefreshToken(token: string): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(ENV.REFRESH_TOKEN_KEY, token);
  }

  static removeRefreshToken(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(ENV.REFRESH_TOKEN_KEY);
  }

  static clearAll(): void {
    this.removeToken();
    this.removeRefreshToken();
  }
}
