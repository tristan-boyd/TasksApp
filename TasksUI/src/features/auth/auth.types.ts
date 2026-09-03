export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface UserDetails {
  email: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  userResponse: UserDetails;
  csrfToken: string;
}
