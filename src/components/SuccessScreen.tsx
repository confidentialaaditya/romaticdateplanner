import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RefreshCw, Home as HomeIcon } from 'lucide-react';

interface SuccessScreenProps {
  isError?: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  onPlanAnother: () => void;
  onBackHome: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({
  isError = false,
  errorMessage,
  onRetry,
  onPlanAnother,
  onBackHome,
}) => {
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center max-w-md mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 rounded-full bg-rose-100 flex items-center justify-center text-4xl mb-6 shadow-md border-2 border-rose-300"
        >
          😭
        </motion.div>

        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold mb-2">
          "Oops… the love letter got lost 😭"
        </h3>
        <p className="text-sm text-[#49363C]/80 mb-6 max-w-xs">
          {errorMessage || 'The server had a tiny hiccup sending the email. Give it another shot!'}
        </p>

        <div className="w-full space-y-3">
          {onRetry && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onRetry}
              className="w-full py-4 rounded-2xl bg-[#EC7FA0] text-white font-bold text-base shadow-md flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try sending again 💌</span>
            </motion.button>
          )}

          <button
            onClick={onBackHome}
            className="w-full py-3 rounded-2xl bg-white text-[#8F455B] font-semibold text-sm border-2 border-[#F4A7B9]/40"
          >
            Back to our little corner ♡
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 text-center max-w-md mx-auto">
      {/* Animated Envelope/Heart Illustration */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="relative mb-8"
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#FCE7EC] via-[#F4A7B9]/40 to-[#FFF8F2] flex items-center justify-center border-4 border-[#F4A7B9] shadow-xl relative">
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-6xl select-none"
          >
            💌
          </motion.span>

          {/* Sparkle Badges */}
          <span className="absolute -top-2 -right-2 text-2xl animate-bounce">
            ✨
          </span>
          <span className="absolute -bottom-2 -left-2 text-2xl animate-bounce delay-150">
            💖
          </span>
        </div>
      </motion.div>

      {/* Main Success Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold mb-2 leading-tight"
      >
        "Your date request has been sent 💕"
      </motion.h2>

      {/* Supporting Copy */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-[#49363C]/80 text-lg font-serif-romantic italic mb-8"
      >
        "Now we wait hehe 🤭"
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full space-y-3"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onPlanAnother}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#EC7FA0] to-[#F4A7B9] text-white font-bold text-base shadow-lg shadow-[#EC7FA0]/25 flex items-center justify-center gap-2"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>Plan another date 🎀</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBackHome}
          className="w-full py-3 px-6 rounded-2xl bg-white text-[#8F455B] font-semibold text-sm border-2 border-[#F4A7B9]/40 hover:bg-[#FCE7EC]/50 transition-colors flex items-center justify-center gap-2"
        >
          <HomeIcon className="w-4 h-4 text-[#EC7FA0]" />
          <span>Back to our little corner ♡</span>
        </motion.button>
      </motion.div>
    </div>
  );
};
