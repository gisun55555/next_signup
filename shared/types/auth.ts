import { SignupFormData } from '@/shared/validations/auth';

export interface User {
  id: string;
  username: string;
  email: string;
  nickname: string;
  profileImage?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
}

export interface SignupFormState {
  currentStep: 1 | 2 | 3;
  step1Data: Partial<SignupFormData>;
  step2Data: Partial<SignupFormData>;
  step3Data: Partial<SignupFormData>;
  isSubmitting: boolean;
  lastSavedAt?: string;
}

export interface SNSProvider {
  id: 'kakao' | 'naver' | 'google' | 'apple';
  name: string;
  icon: string;
  color: string;
  connected: boolean;
  identifier?: string;
}

export interface MockAPIResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
