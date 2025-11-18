import { api } from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  full_name: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: {
    user_id: string;
    role: 'parent' | 'student';
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    verified: boolean;
    subscription_status: string;
    created_at: string;
  };
}

export interface User {
  user_id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'parent' | 'student';
  verified: boolean;
  phone?: string;
  subscription_status: string;
  created_at: string;
}

/**
 * Authentication service for handling user login, signup, and token management
 */
export class AuthService {
  private static TOKEN_KEY = 'access_token';
  private static REFRESH_TOKEN_KEY = 'refresh_token';

  /**
   * Login with email and password
   */
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/api/v1/auth/login', {
      email: credentials.email,
      password: credentials.password,
    });
    
    this.setTokens(response.access_token, response.refresh_token);
    return response;
  }

  /**
   * Parent signup - Step 1: Send phone number
   */
  static async signupParentPhone(phone: string): Promise<{ message: string; user_id: string }> {
    return api.post('/api/v1/auth/parent/signup', { phone });
  }

  /**
   * Parent signup - Step 2: Verify code and complete signup
   */
  static async verifyParent(data: {
    user_id: string;
    code: string;
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/api/v1/auth/parent/verify', data);
    this.setTokens(response.access_token, response.refresh_token);
    return response;
  }

  /**
   * Student signup - Step 1: Enter invitation code and details
   */
  static async signupStudent(data: {
    invite_code: string;
    first_name: string;
    last_name: string;
    email: string;
    password: string;
  }): Promise<{ message: string; user_id: string }> {
    return api.post('/api/v1/auth/student/signup', data);
  }

  /**
   * Student signup - Step 2: Verify email code
   */
  static async verifyStudent(data: {
    user_id: string;
    code: string;
  }): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/api/v1/auth/student/verify', data);
    this.setTokens(response.access_token, response.refresh_token);
    return response;
  }

  /**
   * Get current user profile
   */
  static async getCurrentUser(): Promise<User> {
    const token = this.getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    return api.get<User>('/api/v1/auth/me', token);
  }

  /**
   * Logout user
   */
  static logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Get access token
   */
  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Get refresh token
   */
  static getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  /**
   * Set tokens in localStorage
   */
  private static setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(this.TOKEN_KEY, accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
  }

  /**
   * Refresh access token
   */
  static async refreshAccessToken(): Promise<string> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token found');
    }

    const response = await api.post<AuthResponse>('/api/v1/auth/refresh', {
      refresh_token: refreshToken,
    });

    this.setTokens(response.access_token, response.refresh_token);
    return response.access_token;
  }
}