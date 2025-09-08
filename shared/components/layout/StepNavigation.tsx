interface StepNavigationProps {
  currentStep: number;
  totalSteps: number;
}

export function StepNavigation({ 
  currentStep, 
  totalSteps
}: StepNavigationProps) {
  return (
    <div className="mt-6 text-center">
      <div className="flex justify-center items-center space-x-2 mb-2">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              index + 1 <= currentStep
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {index + 1}
          </div>
        ))}
      </div>
      
      <p className="text-sm text-gray-500">
        {currentStep}단계 / {totalSteps}단계
      </p>
    </div>
  );
}
