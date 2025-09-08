export const SIGNUP_STEPS = {
  STEP1: 1,
  STEP2: 2,
  STEP3: 3,
} as const;

export const SIGNUP_STEP_TITLES = {
  [SIGNUP_STEPS.STEP1]: '기본 정보 입력',
  [SIGNUP_STEPS.STEP2]: '개인 정보 입력',
  [SIGNUP_STEPS.STEP3]: 'SNS 계정 연결',
} as const;

export const SIGNUP_STEP_DESCRIPTIONS = {
  [SIGNUP_STEPS.STEP1]: '아이디, 비밀번호, 이메일, 전화번호를 입력해주세요',
  [SIGNUP_STEPS.STEP2]: '생년월일, 성별, 닉네임을 입력하고 약관에 동의해주세요',
  [SIGNUP_STEPS.STEP3]: '소셜 계정을 연결하여 더 편리하게 이용하세요',
} as const;

export const STORAGE_KEYS = {
  SIGNUP_FORM: 'signup_form_data',
  ACCESS_TOKEN: 'access_token',
  USER_DATA: 'user_data',
  AUTH_STATE: 'auth_state',
} as const;

export const API_ENDPOINTS = {
  SIGNUP: '/api/auth/signup',
  LOGIN: '/api/auth/login',
  CHECK_USERNAME: '/api/auth/check-username',
} as const;
