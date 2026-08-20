import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number; // 1 to 7
  totalSteps: number;
  title: string;
  onBack?: () => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
  title,
  onBack,
}) => {
  return (
    <div className="w-full max-w-md mx-auto px-4 pt-4 pb-2">
      {/* Top Header Row with Back Button and Steps Visual */}
      <div className="flex items-center justify-between mb-3">
        {onBack ? (
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-[#8F455B] text-sm font-medium hover:text-[#EC7FA0] transition-colors py-1 px-2 -ml-2 rounded-lg active:scale-95"
            aria-label="Go back"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        ) : (
          <div className="w-12" />
        )}

        {/* Hearts Progress Visual (♡ ─ ♡ ─ ♡) */}
        <div className="flex items-center gap-1.5 select-none">
          {Array.from({ length: totalSteps }).map((_, index) => {
            const stepNum = index + 1;
            const isCompleted = stepNum < currentStep;
            const isCurrent = stepNum === currentStep;

            return (
              <React.Fragment key={index}>
                <motion.span
                  animate={isCurrent ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                  transition={isCurrent ? { repeat: Infinity, duration: 1.8 } : {}}
                  className={`text-sm transition-colors duration-300 ${
                    isCurrent
                      ? 'text-[#EC7FA0] font-bold'
                      : isCompleted
                      ? 'text-[#F4A7B9]'
                      : 'text-[#FCE7EC]/80'
                  }`}
                >
                  {isCurrent || isCompleted ? '💖' : '♡'}
                </motion.span>
                {index < totalSteps - 1 && (
                  <span
                    className={`h-[2px] w-2 sm:w-3 rounded-full transition-colors duration-300 ${
                      stepNum < currentStep ? 'bg-[#F4A7B9]' : 'bg-[#FCE7EC]'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="w-12" />
      </div>

      {/* Contextual Title */}
      <motion.h2
        key={title}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="font-serif-romantic text-2xl sm:text-3xl font-bold text-[#8F455B] text-center tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  );
};
