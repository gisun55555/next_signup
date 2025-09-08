'use client';

import { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { SNS_PROVIDERS } from '@/shared/constants/sns';

interface SNSConnectionResult {
  success: boolean;
  message?: string;
  data?: {
    identifier?: string;
  };
}

interface Step3FormProps {
  onPrevious: () => void;
  onSubmit: () => void;
  onConnectSNS: (provider: string) => Promise<SNSConnectionResult>;
  isSubmitting: boolean;
}

export function Step3Form({ 
  onPrevious, 
  onSubmit, 
  onConnectSNS, 
  isSubmitting 
}: Step3FormProps) {
  const [snsConnections, setSnsConnections] = useState<Record<string, { connected: boolean; identifier?: string }>>({
    kakao: { connected: false },
    naver: { connected: false },
    google: { connected: false },
    apple: { connected: false },
  });

  const [connectingProvider, setConnectingProvider] = useState<string | null>(null);

  const handleConnectSNS = async (provider: string) => {
    setConnectingProvider(provider);
    try {
      const result = await onConnectSNS(provider);
      if (result.success) {
        setSnsConnections(prev => ({
          ...prev,
          [provider]: {
            connected: true,
            identifier: result.data?.identifier || `${provider}_user@${provider}.com`,
          },
        }));
      }
    } catch {
      // SNS 연결 오류 처리는 mockAPI에서 처리됨
    } finally {
      setConnectingProvider(null);
    }
  };

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">W</span>
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-gray-900">SNS 계정 연결</CardTitle>
        <p className="text-gray-600 text-sm">소셜 계정을 연결하여 더 편리하게 이용하세요.</p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {SNS_PROVIDERS.map((provider) => (
            <div
              key={provider.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
                  style={{ backgroundColor: provider.color }}
                >
                  {provider.icon}
                </div>
                <div>
                  <p className="font-medium">{provider.name}</p>
                  {snsConnections[provider.id]?.connected ? (
                    <p className="text-sm text-green-600">
                      연결됨: {snsConnections[provider.id]?.identifier?.replace(/(.{3}).*(@.*)/, '$1***$2')}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-500">연결되지 않음</p>
                  )}
                </div>
              </div>
              
              <Button
                type="button"
                variant={snsConnections[provider.id]?.connected ? "outline" : "default"}
                size="sm"
                onClick={() => handleConnectSNS(provider.id)}
                disabled={connectingProvider === provider.id}
                className={
                  snsConnections[provider.id]?.connected 
                    ? "border-green-500 text-green-600 hover:bg-green-50" 
                    : ""
                }
              >
                {connectingProvider === provider.id 
                  ? "연결중..." 
                  : snsConnections[provider.id]?.connected 
                    ? "연결됨" 
                    : "연결"
                }
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>SNS 계정 연결은 선택사항입니다.</p>
          <p>연결하지 않아도 회원가입이 가능합니다.</p>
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
            type="button"
            onClick={handleSubmit}
            className="flex-1 bg-gray-600 hover:bg-gray-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? "가입 중..." : "가입하기"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
