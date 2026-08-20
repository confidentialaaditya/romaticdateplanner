import React from 'react';
import { motion } from 'framer-motion';
import { MOOD_OPTIONS } from '../data/bhubaneswarPlaces';
import type { MoodId } from '../types';
import { Check, Sparkles } from 'lucide-react';

interface MoodSelectorProps {
  selectedMood: MoodId | null;
  onSelectMood: (mood: MoodId) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedMood,
  onSelectMood,
}) => {
  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 1 • Your Mood</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "What are you feeling today?"
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {MOOD_OPTIONS.map((mood, idx) => {
          const isSelected = selectedMood === mood.id;

          return (
            <motion.div
              key={mood.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectMood(mood.id)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all relative overflow-hidden flex items-center justify-between shadow-xs ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#FCE7EC] to-[#F4A7B9]/40 border-[#EC7FA0] shadow-md shadow-[#EC7FA0]/15'
                    : 'bg-white/80 border-[#F4A7B9]/30 hover:border-[#F4A7B9]/60 hover:bg-white'
                }`}
              >
                {/* Selected Accent Glow */}
                {isSelected && (
                  <motion.div
                    layoutId="mood-selected-glow"
                    className="absolute inset-0 bg-[#EC7FA0]/5 pointer-events-none"
                  />
                )}

                <div className="flex items-center gap-3.5 pr-4 relative z-10">
                  <span className="text-3xl sm:text-4xl select-none p-2 bg-white/60 rounded-xl shadow-2xs">
                    {mood.emoji}
                  </span>
                  <div>
                    <span className="inline-block text-[11px] font-semibold tracking-wider text-[#EC7FA0] uppercase mb-0.5">
                      {mood.tag}
                    </span>
                    <h4 className="font-semibold text-base sm:text-lg text-[#49363C] leading-snug">
                      {mood.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#49363C]/70">
                      {mood.subtitle}
                    </p>
                  </div>
                </div>

                {/* Selection Checkmark / Heart Indicator */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[#EC7FA0] text-white shadow-xs scale-110'
                        : 'border-2 border-[#F4A7B9]/40 text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
