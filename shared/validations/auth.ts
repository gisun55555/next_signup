import { z } from 'zod';

export const step1Schema = z.object({
  username: z
    .string()
    .min(3, '아이디는 최소 3자 이상이어야 합니다')
    .max(50, '아이디는 최대 50자까지 가능합니다')
    .regex(/^[a-zA-Z0-9_@.-]+$/, '아이디는 영문, 숫자, 언더스코어, @, ., -만 사용 가능합니다'),
  password: z
    .string()
    .min(8, '비밀번호는 최소 8자 이상이어야 합니다')
    .regex(
      /^(?=.*[a-zA-Z])(?=.*\d)/,
      '비밀번호는 영문과 숫자를 포함해야 합니다'
    ),
  confirmPassword: z.string(),
  email: z
    .string()
    .email('올바른 이메일 형식이 아닙니다'),
  phone: z
    .string()
    .regex(/^010-\d{4}-\d{4}$/, '올바른 전화번호 형식이 아닙니다 (010-0000-0000)')
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다',
  path: ['confirmPassword'],
});

export const step2Schema = z.object({
  birthDate: z
    .string()
    .min(1, '생년월일을 선택해주세요')
    .refine((date) => {
      try {
        const birthDate = new Date(date);
        const currentDate = new Date();
        const age = currentDate.getFullYear() - birthDate.getFullYear();
        const monthDiff = currentDate.getMonth() - birthDate.getMonth();
        
        const actualAge = monthDiff < 0 || (monthDiff === 0 && currentDate.getDate() < birthDate.getDate()) 
          ? age - 1 
          : age;
          
        return actualAge >= 14;
      } catch {
        return false;
      }
    }, '만 14세 이상만 가입 가능합니다'),
  gender: z.enum(['male', 'female', 'other']),
  nickname: z
    .string()
    .min(2, '닉네임은 최소 2자 이상이어야 합니다')
    .max(10, '닉네임은 최대 10자까지 가능합니다')
    .regex(/^[가-힣a-zA-Z0-9\s]+$/, '닉네임은 한글, 영문, 숫자만 사용 가능합니다'),
  termsAgreement: z.boolean().refine((val) => val === true, {
    message: '약관에 동의해야 합니다',
  }),
  privacyAgreement: z.boolean().refine((val) => val === true, {
    message: '개인정보 처리방침에 동의해야 합니다',
  }),
  marketingAgreement: z.boolean().optional(),
});

export const step3Schema = z.object({
  snsConnections: z.object({
    kakao: z.object({
      connected: z.boolean(),
      identifier: z.string().optional(),
    }),
    naver: z.object({
      connected: z.boolean(),
      identifier: z.string().optional(),
    }),
    google: z.object({
      connected: z.boolean(),
      identifier: z.string().optional(),
    }),
    apple: z.object({
      connected: z.boolean(),
      identifier: z.string().optional(),
    }),
  }),
});

export const signupSchema = step1Schema.merge(step2Schema).merge(step3Schema);

export type Step1FormData = z.infer<typeof step1Schema>;
export type Step2FormData = z.infer<typeof step2Schema>;
export type Step3FormData = z.infer<typeof step3Schema>;
export type SignupFormData = z.infer<typeof signupSchema>;
