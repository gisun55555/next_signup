'use client';

import { useSignupForm } from '@/shared/hooks/useSignupForm';
import { ProgressBar } from '@/shared/components/layout/ProgressBar';
import { Step1Form } from '@/shared/components/forms/Step1Form';
import { Step2Form } from '@/shared/components/forms/Step2Form';
import { Step2FormData } from '@/shared/validations/auth';
import { Step3Form } from '@/shared/components/forms/Step3Form';
import { SIGNUP_STEPS } from '@/shared/constants/auth';

export default function SignupPage() {
  const {
    formState,
    goToNextStep,
    goToPreviousStep,
    checkUsername,
    connectSNS,
    submitSignup,
  } = useSignupForm();

  const renderCurrentStep = () => {
    switch (formState.currentStep) {
      case SIGNUP_STEPS.STEP1:
        return (
             <Step1Form
               onNext={(data) => goToNextStep(data, 1)}
               onCheckUsername={checkUsername}
             />
        );
      case SIGNUP_STEPS.STEP2:
        return (
          <Step2Form
            onNext={(data: Step2FormData) => goToNextStep(data, 2)}
            onPrevious={goToPreviousStep}
          />
        );
      case SIGNUP_STEPS.STEP3:
        return (
          <Step3Form
            onPrevious={goToPreviousStep}
            onSubmit={submitSignup}
            onConnectSNS={connectSNS}
            isSubmitting={formState.isSubmitting}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        <ProgressBar currentStep={formState.currentStep} totalSteps={3} />
        {renderCurrentStep()}
      </div>
    </div>
  );
}
