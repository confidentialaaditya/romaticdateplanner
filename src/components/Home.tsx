import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2 } from 'lucide-react';

interface HomeProps {
  onStartPlan: () => void;
  onSurpriseMe: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStartPlan, onSurpriseMe }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[85vh] px-4 py-6 text-center max-w-md mx-auto">
      {/* Decorative Top Sparkles */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-2 text-[#EC7FA0] font-medium text-sm tracking-wide bg-[#FCE7EC]/80 px-4 py-1.5 rounded-full border border-[#F4A7B9]/40 shadow-xs"
      >
        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
        <span>a tiny romantic universe</span>
        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
      </motion.div>

      {/* Main Content */}
      <div className="my-auto py-8 flex flex-col items-center">
        {/* Animated Vector Illustration / Doodle */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mb-8"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#FCE7EC] via-[#F4A7B9]/30 to-[#FFF8F2] flex items-center justify-center border-2 border-dashed border-[#F4A7B9]/60 shadow-inner relative">
            <motion.span
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="text-6xl select-none"
            >
              💌
            </motion.span>
            
            {/* Tiny floating badges */}
            <motion.span
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -top-2 -right-2 text-xl"
            >
              🎀
            </motion.span>
            <motion.span
              animate={{ y: [4, -4, 4] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="absolute -bottom-1 -left-2 text-xl"
            >
              💖
            </motion.span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif-romantic text-4xl sm:text-5xl font-bold text-[#8F455B] tracking-tight leading-tight mb-3"
        >
          So… what are we doing next? 💕
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#49363C]/80 text-base sm:text-lg max-w-xs font-normal"
        >
          Pick a mood and I'll handle the rest.
        </motion.p>
      </div>

      {/* Buttons & Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="w-full flex flex-col gap-3.5 mb-2"
      >
        {/* Primary CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStartPlan}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#EC7FA0] to-[#F4A7B9] text-white font-semibold text-lg shadow-lg shadow-[#EC7FA0]/25 hover:shadow-xl hover:shadow-[#EC7FA0]/35 transition-all flex items-center justify-center gap-2 border border-white/20 active:translate-y-0.5"
        >
          <span>Plan a date 🎀</span>
        </motion.button>

        {/* Secondary CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSurpriseMe}
          className="w-full py-3.5 px-6 rounded-2xl bg-white/90 text-[#8F455B] font-medium text-base border-2 border-[#F4A7B9]/50 hover:bg-[#FCE7EC]/50 transition-all flex items-center justify-center gap-2 shadow-xs active:translate-y-0.5"
        >
          <Wand2 className="w-4 h-4 text-[#EC7FA0]" />
          <span>Surprise me ✨</span>
        </motion.button>

        {/* Footer */}
        <p className="text-xs text-[#8F455B]/60 font-serif-romantic italic mt-4">
          made for little moments ♡
        </p>
      </motion.div>
    </div>
  );
};
