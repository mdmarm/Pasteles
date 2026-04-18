import { STEPS } from "../types/cake";

interface StepProgressProps {
  currentStep: number;
  completedSteps: Set<number>;
}

export function StepProgress({ currentStep, completedSteps }: StepProgressProps) {
  return (
    <div className="flex items-center justify-center gap-1 px-2">
      {STEPS.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = completedSteps.has(index);

        return (
          <div key={step.key} className="flex items-center">
            <div
              className={`
                progress-step flex flex-col items-center gap-1
                ${isActive ? "active" : ""}
              `}
            >
              <div
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold
                  transition-all duration-300 border-2
                  ${isActive
                    ? "bg-pink-400 border-pink-400 text-white shadow-lg shadow-pink-200"
                    : isCompleted
                    ? "bg-pink-200 border-pink-300 text-pink-600"
                    : "bg-white border-pink-200 text-pink-300"
                  }
                `}
              >
                {isCompleted && !isActive ? "✓" : step.emoji}
              </div>
              <span
                className={`
                  text-xs font-semibold hidden sm:block
                  ${isActive ? "text-pink-500" : isCompleted ? "text-pink-400" : "text-pink-200"}
                `}
              >
                {step.label}
              </span>
            </div>

            {index < STEPS.length - 1 && (
              <div
                className={`
                  h-0.5 w-6 sm:w-10 mx-0.5 rounded-full transition-all duration-500
                  ${isCompleted ? "bg-pink-300" : "bg-pink-100"}
                `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
