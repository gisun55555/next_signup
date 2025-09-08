'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step1Schema, Step1FormData } from '@/shared/validations/auth';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Eye, EyeOff } from 'lucide-react';

interface Step1FormProps {
  onNext: (data: Step1FormData) => void;
  onCheckUsername: (username: string) => Promise<{ success: boolean; message: string }>;
}

export function Step1Form({ onNext, onCheckUsername }: Step1FormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [usernameCheck, setUsernameCheck] = useState<{ success: boolean; message: string } | null>(null);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setError,
    clearErrors,
  } = useForm<Step1FormData>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
      email: '',
      phone: '',
    },
    mode: 'onChange',
  });

  const watchedUsername = watch('username');


  const handleUsernameCheck = async () => {
    if (!watchedUsername || watchedUsername.length < 3) {
      setUsernameCheck({ success: false, message: '아이디는 최소 3자 이상이어야 합니다' });
      return;
    }

    setIsCheckingUsername(true);
    try {
      const result = await onCheckUsername(watchedUsername);
      setUsernameCheck(result);
      
      if (!result.success) {
        setError('username', { message: result.message });
      } else {
        clearErrors('username');
      }
    } catch {
      setUsernameCheck({ success: false, message: '네트워크 오류가 발생했습니다' });
    } finally {
      setIsCheckingUsername(false);
    }
  };

  const onSubmit = (data: Step1FormData) => {
    if (!usernameCheck?.success) {
      setError('username', { message: '아이디 중복 확인을 해주세요' });
      return;
    }
    
    onNext(data);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">W</span>
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-gray-900">회원가입</CardTitle>
        <p className="text-gray-600 text-sm">가입에 필요한 정보를 입력해주세요.</p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">아이디</Label>
            <div className="flex gap-2">
              <Input
                id="username"
                placeholder="아이디를 입력하세요"
                {...register('username')}
                className={errors.username ? 'border-red-500' : ''}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleUsernameCheck}
                disabled={isCheckingUsername || !watchedUsername}
                className="whitespace-nowrap"
              >
                {isCheckingUsername ? '확인중...' : '중복확인'}
              </Button>
            </div>
            {usernameCheck && (
              <p className={`text-sm ${usernameCheck.success ? 'text-green-600' : 'text-red-500'}`}>
                {usernameCheck.message}
              </p>
            )}
            {errors.username && (
              <p className="text-sm text-red-500">{errors.username.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">비밀번호</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="비밀번호를 입력하세요"
                {...register('password')}
                className={errors.password ? 'border-red-500' : ''}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
            <p className="text-xs text-gray-500">
              영문 대소문자, 숫자, 특수문자 중 최소 2가지 이상을 포함하여 최소 8자 이상
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">비밀번호 재확인</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="비밀번호를 다시 한번 입력하세요"
                {...register('confirmPassword')}
                className={errors.confirmPassword ? 'border-red-500' : ''}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              type="email"
              placeholder="이메일을 입력하세요"
              {...register('email')}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">전화번호</Label>
            <Input
              id="phone"
              placeholder="010-0000-0000"
              {...register('phone')}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full bg-gray-600 hover:bg-gray-700"
            disabled={!isValid || !usernameCheck?.success}
          >
            다음 단계
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
