import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { SignupFormState } from '@/shared/types/auth';
import { SignupFormData } from '@/shared/validations/auth';
import { storage } from '@/shared/utils/storage';
import { mockAPI } from '@/shared/utils/api';

export const useSignupForm = () => {
  const router = useRouter();
  const [formState, setFormState] = useState<SignupFormState>({
    currentStep: 1,
    step1Data: {},
    step2Data: {},
    step3Data: {},
    isSubmitting: false,
  });

  // 폼 데이터 저장 (메모리에서만 관리)
  const saveFormData = useCallback((stepData: Partial<SignupFormData>, step: number) => {
    setFormState(prev => ({
      ...prev,
      [`step${step}Data`]: { ...(prev[`step${step}Data` as keyof SignupFormState] as object), ...stepData },
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  // 다음 단계로 이동
  const goToNextStep = useCallback((stepData: Partial<SignupFormData>, currentStep: number) => {
    saveFormData(stepData, currentStep);
    
    if (currentStep < 3) {
      setFormState(prev => ({
        ...prev,
        currentStep: (currentStep + 1) as 1 | 2 | 3,
      }));
    }
  }, [saveFormData]);

  // 이전 단계로 이동
  const goToPreviousStep = useCallback(() => {
    if (formState.currentStep > 1) {
      setFormState(prev => ({
        ...prev,
        currentStep: (prev.currentStep - 1) as 1 | 2 | 3,
      }));
    }
  }, [formState.currentStep]);

  // 아이디 중복 확인
  const checkUsername = useCallback(async (username: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await mockAPI.checkUsername(username);
      return {
        success: response.success,
        message: response.message || '알 수 없는 오류가 발생했습니다',
      };
    } catch {
      return {
        success: false,
        message: '네트워크 오류가 발생했습니다',
      };
    }
  }, []);

  // SNS 연결
  const connectSNS = useCallback(async (provider: string) => {
    try {
      const response = await mockAPI.connectSNS(provider);
      if (response.success && response.data) {
        const currentConnections = formState.step3Data.snsConnections || {
          kakao: { connected: false },
          naver: { connected: false },
          google: { connected: false },
          apple: { connected: false },
        };
        
        const updatedSNSData = {
          ...currentConnections,
          [provider]: {
            connected: true,
            identifier: response.data.identifier,
          },
        };
        
        saveFormData({ snsConnections: updatedSNSData }, 3);
        return response;
      }
      return response;
    } catch {
      return {
        success: false,
        message: 'SNS 연결 중 오류가 발생했습니다',
      };
    }
  }, [formState.step3Data.snsConnections, saveFormData]);

  // 최종 회원가입 제출
  const submitSignup = useCallback(async () => {
    setFormState(prev => ({ ...prev, isSubmitting: true }));
    
    try {
      // 전체 폼 데이터 합치기
      const completeFormData: SignupFormData = {
        ...formState.step1Data,
        ...formState.step2Data,
        ...formState.step3Data,
      } as SignupFormData;

      const response = await mockAPI.signup(completeFormData);
      
      if (response.success && response.data) {
        // 인증 상태 저장
        const authState = {
          user: response.data.user,
          accessToken: response.data.accessToken,
          isAuthenticated: true,
        };
        
        storage.setAuthState(authState);
        storage.setAccessToken(response.data.accessToken);
        storage.setUserData(response.data.user);
        
        // 폼 상태 초기화 (메모리에서만 관리)
        setFormState({
          currentStep: 1,
          step1Data: {},
          step2Data: {},
          step3Data: {},
          isSubmitting: false,
        });
        
        // 환영 페이지로 이동
        router.push('/welcome');
      } else {
        throw new Error(response.error || '회원가입에 실패했습니다');
      }
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    } finally {
      setFormState(prev => ({ ...prev, isSubmitting: false }));
    }
  }, [formState, router]);

  // 폼 데이터 초기화
  const resetForm = useCallback(() => {
    setFormState({
      currentStep: 1,
      step1Data: {},
      step2Data: {},
      step3Data: {},
      isSubmitting: false,
    });
  }, []);

  return {
    formState,
    goToNextStep,
    goToPreviousStep,
    checkUsername,
    connectSNS,
    submitSignup,
    resetForm,
    saveFormData,
  };
};
