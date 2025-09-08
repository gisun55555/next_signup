import { STORAGE_KEYS } from '@/shared/constants/auth';
import { SignupFormState, AuthState, User } from '@/shared/types/auth';

export const storage = {
  setSignupFormData: (data: Partial<SignupFormState>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.SIGNUP_FORM, JSON.stringify(data));
    }
  },

  getSignupFormData: (): Partial<SignupFormState> | null => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(STORAGE_KEYS.SIGNUP_FORM);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },

  clearSignupFormData: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.SIGNUP_FORM);
    }
  },

  setAuthState: (authState: AuthState) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.AUTH_STATE, JSON.stringify(authState));
    }
  },

  getAuthState: (): AuthState | null => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(STORAGE_KEYS.AUTH_STATE);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },

  clearAuthState: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.AUTH_STATE);
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    }
  },

  setAccessToken: (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
    }
  },

  getAccessToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    }
    return null;
  },

  setUserData: (user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
    }
  },

  getUserData: (): User | null => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },
};
