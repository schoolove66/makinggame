import React from "react";

interface ProgressBarProps {
  currentStep: number; // 1 to 4
}

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  const steps = [
    { num: 1, label: "시작" },
    { num: 2, label: "기관 선택" },
    { num: 3, label: "질문 답하기" },
    { num: 4, label: "PRD 완성" },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-200 py-4 px-4 shadow-sm" aria-label="진행 단계">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        {steps.map((step, idx) => {
          const isActive = currentStep === step.num;
          const isCompleted = currentStep > step.num;

          return (
            <React.Fragment key={step.num}>
              {/* Step item */}
              <div className="flex items-center space-x-2">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    isActive
                      ? "bg-blue-600 text-white ring-4 ring-blue-100"
                      : isCompleted
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-400"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  {step.num}
                </span>
                <span
                  className={`text-base font-semibold ${
                    isActive
                      ? "text-blue-600 font-bold"
                      : isCompleted
                      ? "text-gray-700"
                      : "text-gray-400 font-normal"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-4 ${
                    isCompleted ? "bg-blue-400" : "bg-gray-200"
                  }`}
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}
