'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step2Schema, Step2FormData } from '@/shared/validations/auth';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Checkbox } from '@/shared/components/ui/checkbox';

interface Step2FormProps {
  onNext: (data: Step2FormData) => void;
  onPrevious: () => void;
}

export function Step2Form({ onNext, onPrevious }: Step2FormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
    trigger,
  } = useForm<Step2FormData>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      birthDate: '',
      gender: undefined,
      nickname: '',
      termsAgreement: false,
      privacyAgreement: false,
      marketingAgreement: false,
    },
    mode: 'onChange',
  });



  const watchedTermsAgreement = watch('termsAgreement');
  const watchedPrivacyAgreement = watch('privacyAgreement');
  const watchedMarketingAgreement = watch('marketingAgreement');

  const handleAllTermsChange = async (checked: boolean) => {
    setValue('termsAgreement', checked);
    setValue('privacyAgreement', checked);
    setValue('marketingAgreement', checked);
    
    // 폼 검증 트리거
    await trigger(['termsAgreement', 'privacyAgreement', 'marketingAgreement']);
  };

  const onSubmit = (data: Step2FormData) => {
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
        <CardTitle className="text-2xl font-bold text-gray-900">개인정보 입력</CardTitle>
        <p className="text-gray-600 text-sm">추가 정보를 입력하고 약관에 동의해주세요.</p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="birthDate">생년월일</Label>
            <Input
              id="birthDate"
              type="date"
              {...register('birthDate')}
              className={errors.birthDate ? 'border-red-500' : ''}
            />
            {errors.birthDate && (
              <p className="text-sm text-red-500">{errors.birthDate.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>성별</Label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="male"
                  {...register('gender')}
                  className="text-blue-600"
                />
                <span className="text-sm">남성</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="female"
                  {...register('gender')}
                  className="text-blue-600"
                />
                <span className="text-sm">여성</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="other"
                  {...register('gender')}
                  className="text-blue-600"
                />
                <span className="text-sm">기타</span>
              </label>
            </div>
            {errors.gender && (
              <p className="text-sm text-red-500">{errors.gender.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="nickname">닉네임</Label>
            <Input
              id="nickname"
              placeholder="닉네임을 입력하세요"
              {...register('nickname')}
              className={errors.nickname ? 'border-red-500' : ''}
            />
            {errors.nickname && (
              <p className="text-sm text-red-500">{errors.nickname.message}</p>
            )}
          </div>

          <div className="space-y-4 border-t pt-4">
            <h3 className="font-medium text-gray-900">약관 동의</h3>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="allTerms"
                checked={watchedTermsAgreement && watchedPrivacyAgreement && watchedMarketingAgreement}
                onCheckedChange={handleAllTermsChange}
              />
              <Label htmlFor="allTerms" className="text-sm font-medium">
                전체 약관에 동의합니다.
              </Label>
            </div>

            <div className="space-y-3 pl-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="termsAgreement"
                  checked={watchedTermsAgreement}
                  onCheckedChange={async (checked) => {
                    setValue('termsAgreement', !!checked);
                    await trigger('termsAgreement');
                  }}
                />
                <Label htmlFor="termsAgreement" className="text-sm">
                  (필수) 서비스 이용약관에 동의합니다.
                </Label>
                <Button type="button" variant="link" className="p-0 h-auto text-xs text-blue-600">
                  전문보기
                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="privacyAgreement"
                  checked={watchedPrivacyAgreement}
                  onCheckedChange={async (checked) => {
                    setValue('privacyAgreement', !!checked);
                    await trigger('privacyAgreement');
                  }}
                />
                <Label htmlFor="privacyAgreement" className="text-sm">
                  (필수) 개인정보 수집 및 이용에 동의합니다.
                </Label>
                <Button type="button" variant="link" className="p-0 h-auto text-xs text-blue-600">
                  전문보기
                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="marketingAgreement"
                  checked={watchedMarketingAgreement}
                  onCheckedChange={async (checked) => {
                    setValue('marketingAgreement', !!checked);
                    await trigger('marketingAgreement');
                  }}
                />
                <Label htmlFor="marketingAgreement" className="text-sm">
                  (선택) 마케팅 정보 활용 및 광고 수신에 동의합니다.
                </Label>
                <Button type="button" variant="link" className="p-0 h-auto text-xs text-blue-600">
                  전문보기
                </Button>
              </div>
            </div>

            {errors.termsAgreement && (
              <p className="text-sm text-red-500">{errors.termsAgreement.message}</p>
            )}
            {errors.privacyAgreement && (
              <p className="text-sm text-red-500">{errors.privacyAgreement.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onPrevious}
              className="flex-1"
            >
              이전
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gray-600 hover:bg-gray-700"
              disabled={!isValid}
            >
              다음 단계
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
