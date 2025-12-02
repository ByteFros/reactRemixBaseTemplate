import { httpClient } from "./httpClient";
import { API_ENDPOINTS } from "./endpoints";

// Example types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

// Example API service
export const authApi = {
  login: (credentials: LoginRequest) =>
    httpClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials),

  logout: () => httpClient.post(API_ENDPOINTS.AUTH.LOGOUT),

  getCurrentUser: () => httpClient.get<User>(API_ENDPOINTS.AUTH.ME),
};

// Example usage in a component:
// const { data, error } = await authApi.login({ email, password });
