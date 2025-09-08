'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { storage } from '@/shared/utils/storage';
import { User } from '@/shared/types/auth';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog';

export default function WelcomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const authState = storage.getAuthState();
    const userData = storage.getUserData();
    
    if (authState?.isAuthenticated && userData) {
      setUser(userData);
    }
    
    setIsLoading(false);
  }, [router]);

  const handleGoToSignup = () => {
    setShowLoginModal(false);
    router.push('/signup');
  };

  const handleCloseModal = () => {
    setShowLoginModal(false);
    router.push('/signup');
  };

  const handleLogout = () => {
    storage.clearAuthState();
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white text-sm font-bold">W</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900">우리의이야기</h1>
              </div>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">안녕하세요, {user.nickname}님!</span>
                  <Button onClick={handleLogout} variant="outline" size="sm">
                    로그아웃
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setShowLoginModal(true)} size="sm">
                  시작하기
                </Button>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          {user ? (
            <div className="text-center">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  환영합니다, {user.nickname}님!
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  우리의이야기에 오신 것을 진심으로 환영합니다.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">프로필</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">아이디: {user.username}</p>
                        <p className="text-sm text-gray-600">이메일: {user.email}</p>
                        <p className="text-sm text-gray-600">닉네임: {user.nickname}</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">서비스</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">
                        다양한 기능을 이용해보세요.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">설정</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">
                        계정 설정을 관리하세요.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  우리의이야기에 오신 것을 환영합니다
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  함께 만들어가는 특별한 이야기를 시작해보세요
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-xl">간편한 시작</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">
                        몇 분만 투자하면 바로 시작할 수 있습니다.
                      </p>
                      <Button onClick={() => setShowLoginModal(true)} className="w-full">
                        지금 시작하기
                      </Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-xl">안전한 서비스</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">
                        개인정보 보호와 데이터 안전을 최우선으로 합니다.
                      </p>
                      <Button variant="outline" className="w-full">
                        더 알아보기
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">W</span>
              </div>
            </div>
            <DialogTitle className="text-xl font-bold text-gray-900">
              로그인이 필요합니다
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              이 서비스를 이용하려면 먼저 회원가입을 진행해주세요.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter className="flex-col space-y-2 sm:space-y-0 sm:flex-row sm:space-x-2">
            <Button
              onClick={handleCloseModal}
              variant="outline"
              className="w-full sm:w-auto"
            >
              나중에
            </Button>
            <Button
              onClick={handleGoToSignup}
              className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700"
            >
              회원가입하기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}