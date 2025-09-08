import { MockAPIResponse, User } from '@/shared/types/auth';
import { SignupFormData } from '@/shared/validations/auth';

// Mock API 지연 시뮬레이션
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 사용자 데이터베이스 (실제로는 서버에 저장)
const mockUsers: User[] = [];

export const mockAPI = {
  // 아이디 중복 확인
  checkUsername: async (username: string): Promise<MockAPIResponse> => {
    await delay(500); // 네트워크 지연 시뮬레이션
    
    const exists = mockUsers.some(user => user.username === username);
    
    if (exists) {
      return {
        success: false,
        message: '이미 사용 중인 아이디입니다',
      };
    }
    
    return {
      success: true,
      message: '사용 가능한 아이디입니다',
    };
  },

  // 회원가입
  signup: async (formData: SignupFormData): Promise<MockAPIResponse<{ user: User; accessToken: string }>> => {
    await delay(1000); // 네트워크 지연 시뮬레이션
    
    // 아이디 중복 재확인
    const usernameExists = mockUsers.some(user => user.username === formData.username);
    if (usernameExists) {
      return {
        success: false,
        error: '이미 사용 중인 아이디입니다',
      };
    }
    
    // 새 사용자 생성
    const newUser: User = {
      id: `user_${Date.now()}`,
      username: formData.username,
      email: formData.email,
      nickname: formData.nickname,
      createdAt: new Date().toISOString(),
    };
    
    // Mock 토큰 생성
    const accessToken = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // 사용자 저장
    mockUsers.push(newUser);
    
    return {
      success: true,
      data: {
        user: newUser,
        accessToken,
      },
      message: '회원가입이 완료되었습니다',
    };
  },

  // 로그인
  login: async (username: string, _password: string): Promise<MockAPIResponse<{ user: User; accessToken: string }>> => {
    await delay(800);
    
    const user = mockUsers.find(u => u.username === username);
    
    if (!user) {
      return {
        success: false,
        error: '아이디 또는 비밀번호가 올바르지 않습니다',
      };
    }
    
    const accessToken = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      success: true,
      data: {
        user,
        accessToken,
      },
    };
  },

  // SNS 연결 시뮬레이션
  connectSNS: async (provider: string): Promise<MockAPIResponse<{ identifier: string }>> => {
    await delay(1500); // SNS 인증 시뮬레이션
    
    // Mock 식별자 생성 (마스킹된 형태)
    const identifier = `${provider}_${Math.random().toString(36).substr(2, 8)}@${provider}.com`;
    
    return {
      success: true,
      data: { identifier },
      message: `${provider} 계정이 연결되었습니다`,
    };
  },
};
