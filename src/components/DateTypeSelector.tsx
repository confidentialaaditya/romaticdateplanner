import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DATE_TYPE_OPTIONS } from '../data/bhubaneswarPlaces';
import type { DateTypeId } from '../types';
import { Sparkles, Heart } from 'lucide-react';

interface DateTypeSelectorProps {
  selectedDateType: DateTypeId | null;
  onSelectDateType: (dateType: DateTypeId) => void;
}

export const DateTypeSelector: React.FC<DateTypeSelectorProps> = ({
  selectedDateType,
  onSelectDateType,
}) => {
  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 2 • The Activity</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "Okayyy… what kinda date? 👀"
        </h3>
      </div>

      {/* Playful alert banner when "Just Us" is selected */}
      <AnimatePresence>
        {selectedDateType === 'just_us' && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="mb-4 p-3 rounded-2xl bg-red-100/90 border border-red-300 text-[#8F455B] text-center shadow-xs overflow-hidden"
          >
            <p className="text-sm font-semibold flex items-center justify-center gap-2">
              <span>Oh? 👀 Say less 🤭</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            </p>
            <p className="text-xs text-red-800/80 mt-0.5">
              Strictly private staycation & cozy hotel recommendations loaded!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
        {DATE_TYPE_OPTIONS.map((item, idx) => {
          const isSelected = selectedDateType === item.id;
          const isJustUs = item.isJustUs;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectDateType(item.id)}
                className={`w-full h-full text-left p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between relative overflow-hidden shadow-2xs ${
                  isSelected
                    ? isJustUs
                      ? 'bg-gradient-to-br from-red-100 to-rose-200 border-red-400 shadow-md shadow-red-300/30'
                      : 'bg-gradient-to-br from-[#FCE7EC] to-[#F4A7B9]/40 border-[#EC7FA0] shadow-md shadow-[#EC7FA0]/20'
                    : isJustUs
                    ? 'bg-red-50/60 border-red-200/70 hover:border-red-300 hover:bg-red-50'
                    : 'bg-white/80 border-[#F4A7B9]/30 hover:border-[#F4A7B9]/60 hover:bg-white'
                }`}
              >
                {/* Badge if present */}
                {item.badge && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500 text-white shadow-2xs animate-pulse">
                    {item.badge}
                  </span>
                )}

                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-3xl select-none">{item.emoji}</span>
                </div>

                <div>
                  <h4 className={`font-semibold text-sm sm:text-base leading-snug mb-1 ${
                    isJustUs ? 'text-red-900 font-bold' : 'text-[#49363C]'
                  }`}>
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#49363C]/75 line-clamp-2 leading-tight">
                    {item.desc}
                  </p>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
