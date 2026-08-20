import React from 'react';
import { motion } from 'framer-motion';
import type { DatePlanState } from '../types';
import { MOOD_OPTIONS, DATE_TYPE_OPTIONS } from '../data/bhubaneswarPlaces';
import { Edit2, Send, Sparkles, MapPin, Calendar, Clock, MessageCircle } from 'lucide-react';

interface ReviewCardProps {
  planState: DatePlanState;
  onEditStep: (step: number) => void;
  onSubmitDateRequest: () => void;
  isSending: boolean;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  planState,
  onEditStep,
  onSubmitDateRequest,
  isSending,
}) => {
  const moodObj = MOOD_OPTIONS.find((m) => m.id === planState.mood);
  const dateTypeObj = DATE_TYPE_OPTIONS.find((d) => d.id === planState.dateType);

  const formattedDate = planState.selectedDate
    ? new Date(planState.selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Upcoming Romantic Day';

  const locationTitle = planState.selectedPlace
    ? planState.selectedPlace.name
    : planState.customPlace || 'Secret Special Spot';

  const locationArea = planState.selectedPlace?.area || 'Bhubaneswar';

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Almost there 💌</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "Okay… here's the plan 💕"
        </h3>
      </div>

      {/* Romantic Invitation Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-3xl bg-gradient-to-b from-[#FFF8F2] via-white to-[#FCE7EC]/50 border-4 border-[#F4A7B9]/60 p-6 shadow-xl overflow-hidden"
      >
        {/* Ribbon / Bow Ornament */}
        <div className="absolute -top-3 right-6 text-3xl select-none z-10">
          🎀
        </div>

        {/* Card Header Stamp */}
        <div className="text-center pb-4 border-b-2 border-dashed border-[#F4A7B9]/40 mb-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EC7FA0] bg-[#FCE7EC] px-3 py-1 rounded-full border border-[#F4A7B9]/30">
            💗 OUR LITTLE PLAN
          </span>
          <h4 className="font-serif-romantic text-3xl font-bold text-[#8F455B] mt-2">
            {dateTypeObj?.title || 'Special Romantic Date'}
          </h4>
          <p className="text-xs text-[#8F455B]/70 italic mt-0.5">
            "{moodObj?.title || 'Just us energy'}"
          </p>
        </div>

        {/* Items Grid */}
        <div className="space-y-4 text-left">
          {/* Mood */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF8F2] border border-[#F4A7B9]/30">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{moodObj?.emoji || '🎀'}</span>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#EC7FA0] font-bold">Mood</p>
                <p className="font-semibold text-sm text-[#49363C]">{moodObj?.title || 'Spoiled'}</p>
              </div>
            </div>
            <button
              onClick={() => onEditStep(1)}
              className="p-1.5 rounded-lg text-[#8F455B] hover:bg-[#FCE7EC] transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>

          {/* Date & Time */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF8F2] border border-[#F4A7B9]/30">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FCE7EC] text-[#EC7FA0] flex items-center justify-center font-bold">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#EC7FA0] font-bold">When & What Time</p>
                <p className="font-semibold text-sm text-[#49363C]">{formattedDate}</p>
                <p className="text-xs text-[#8F455B] font-semibold flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3 text-[#EC7FA0]" />
                  <span>{planState.selectedTimeSlot || 'Flexible'}</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => onEditStep(3)}
              className="p-1.5 rounded-lg text-[#8F455B] hover:bg-[#FCE7EC] transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>

          {/* Place */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF8F2] border border-[#F4A7B9]/30">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FCE7EC] text-[#EC7FA0] flex items-center justify-center font-bold">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#EC7FA0] font-bold">Where</p>
                <p className="font-semibold text-sm text-[#49363C]">{locationTitle}</p>
                <p className="text-xs text-[#49363C]/70">{locationArea}</p>
              </div>
            </div>
            <button
              onClick={() => onEditStep(5)}
              className="p-1.5 rounded-lg text-[#8F455B] hover:bg-[#FCE7EC] transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>

          {/* Custom Idea if present */}
          {planState.customIdea && (
            <div className="p-3 rounded-2xl bg-[#FFF3F6] border border-[#EC7FA0]/30 text-left">
              <p className="text-[10px] uppercase tracking-wider text-[#EC7FA0] font-bold">Custom Vision</p>
              <p className="text-xs text-[#49363C] italic mt-0.5">"{planState.customIdea}"</p>
            </div>
          )}

          {/* Optional Message if present */}
          {planState.optionalMessage && (
            <div className="p-3 rounded-2xl bg-[#FCE7EC] border border-[#F4A7B9]/60 text-left flex items-start justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#8F455B] font-bold flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  <span>Personal Note</span>
                </p>
                <p className="text-xs text-[#8F455B] font-semibold italic mt-0.5">
                  "{planState.optionalMessage}"
                </p>
              </div>
              <button
                onClick={() => onEditStep(6)}
                className="p-1.5 rounded-lg text-[#8F455B] hover:bg-[#F4A7B9]/30 transition-colors"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Heart Seal Footer */}
        <div className="mt-6 pt-4 border-t border-dashed border-[#F4A7B9]/40 text-center">
          <p className="text-[11px] text-[#8F455B]/70 font-serif-romantic italic">
            Ready to make it official? ♡
          </p>
        </div>
      </motion.div>

      {/* Heartbeat CTA Submit Button */}
      <div className="mt-6">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onSubmitDateRequest}
          disabled={isSending}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#EC7FA0] via-[#F4A7B9] to-[#EC7FA0] text-white font-bold text-lg shadow-xl shadow-[#EC7FA0]/30 hover:shadow-2xl transition-all flex items-center justify-center gap-2 border border-white/20 animate-pulse-heart"
        >
          <Send className="w-5 h-5" />
          <span>{isSending ? 'Sending your love letter… 💌' : 'Send my date request 💌'}</span>
        </motion.button>
      </div>
    </div>
  );
};
