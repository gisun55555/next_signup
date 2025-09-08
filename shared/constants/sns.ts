import { SNSProvider } from '@/shared/types/auth';

export const SNS_PROVIDERS: SNSProvider[] = [
  {
    id: 'kakao',
    name: '카카오',
    icon: '💬',
    color: '#FEE500',
    connected: false,
  },
  {
    id: 'naver',
    name: '네이버',
    icon: '🟢',
    color: '#03C75A',
    connected: false,
  },
  {
    id: 'google',
    name: '구글',
    icon: '🔍',
    color: '#4285F4',
    connected: false,
  },
  {
    id: 'apple',
    name: '애플',
    icon: '🍎',
    color: '#000000',
    connected: false,
  },
];

export const SNS_CONNECT_MESSAGES = {
  kakao: '카카오 계정을 연결하시겠습니까?',
  naver: '네이버 계정을 연결하시겠습니까?',
  google: '구글 계정을 연결하시겠습니까?',
  apple: '애플 계정을 연결하시겠습니까?',
} as const;
