import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock, Check } from 'lucide-react';

interface TimePickerProps {
  selectedPeriod: 'morning' | 'afternoon' | 'evening' | 'night' | null;
  selectedTimeSlot: string | null;
  onSelectPeriod: (period: 'morning' | 'afternoon' | 'evening' | 'night') => void;
  onSelectTimeSlot: (slot: string) => void;
}

export const TimePicker: React.FC<TimePickerProps> = ({
  selectedPeriod,
  selectedTimeSlot,
  onSelectPeriod,
  onSelectTimeSlot,
}) => {
  const [showCustomTimeInput, setShowCustomTimeInput] = useState(false);
  const [customTime, setCustomTime] = useState('');

  const periods = [
    { id: 'morning', label: 'Morning', emoji: '🌤️', range: '8:00 AM - 12:00 PM' },
    { id: 'afternoon', label: 'Afternoon', emoji: '☀️', range: '12:00 PM - 4:30 PM' },
    { id: 'evening', label: 'Evening', emoji: '🌅', range: '5:00 PM - 8:00 PM' },
    { id: 'night', label: 'Night', emoji: '🌙', range: '8:00 PM - 11:30 PM' },
  ] as const;

  const slotsMap: Record<string, string[]> = {
    morning: ['8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    afternoon: ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '3:00 PM', '4:00 PM'],
    evening: ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM'],
    night: ['8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM'],
  };

  const handleCustomTimeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTime) {
      // Format 24h to 12h nicely
      const [h, m] = customTime.split(':');
      const hour = parseInt(h, 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedHour = hour % 12 || 12;
      const formatted = `${formattedHour}:${m} ${ampm}`;

      onSelectTimeSlot(formatted);
      setShowCustomTimeInput(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 4 • The Time</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "What time feels right?"
        </h3>
      </div>

      {/* Time Period Selector Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {periods.map((p) => {
          const isSelected = selectedPeriod === p.id;

          return (
            <motion.button
              key={p.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectPeriod(p.id)}
              className={`p-3.5 rounded-2xl border-2 transition-all text-left flex flex-col justify-between shadow-2xs relative overflow-hidden ${
                isSelected
                  ? 'bg-gradient-to-br from-[#FCE7EC] to-[#F4A7B9]/40 border-[#EC7FA0] shadow-md shadow-[#EC7FA0]/15'
                  : 'bg-white/80 border-[#F4A7B9]/30 hover:border-[#F4A7B9]/60 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-3xl select-none">{p.emoji}</span>
                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-[#EC7FA0] text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </div>
              <div>
                <h4 className="font-semibold text-base text-[#49363C]">{p.label}</h4>
                <p className="text-[11px] text-[#49363C]/70">{p.range}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Available Slots Chip Grid */}
      <AnimatePresence mode="wait">
        {selectedPeriod && (
          <motion.div
            key={selectedPeriod}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="p-4 rounded-2xl bg-white/90 border-2 border-[#F4A7B9]/40 shadow-xs mb-4"
          >
            <p className="text-xs font-semibold text-[#8F455B] uppercase tracking-wider mb-3 text-center">
              Available {selectedPeriod} time slots:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {slotsMap[selectedPeriod].map((slot) => {
                const isSelectedSlot = selectedTimeSlot === slot;

                return (
                  <motion.button
                    key={slot}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onSelectTimeSlot(slot)}
                    className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-2xs border ${
                      isSelectedSlot
                        ? 'bg-[#EC7FA0] text-white border-[#EC7FA0] shadow-sm shadow-[#EC7FA0]/25'
                        : 'bg-[#FFF8F2] text-[#49363C] border-[#F4A7B9]/40 hover:bg-[#FCE7EC]/60'
                    }`}
                  >
                    {slot}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Slot pill */}
      {selectedTimeSlot && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-4"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EC7FA0] text-white text-sm font-semibold shadow-xs">
            <Clock className="w-3.5 h-3.5" />
            <span>Time: {selectedTimeSlot}</span>
          </span>
        </motion.div>
      )}

      {/* Custom Time Option */}
      <div className="text-center">
        {!showCustomTimeInput ? (
          <button
            onClick={() => setShowCustomTimeInput(true)}
            className="text-xs text-[#8F455B] underline hover:text-[#EC7FA0] transition-colors py-1"
          >
            Choose exact time manually
          </button>
        ) : (
          <form onSubmit={handleCustomTimeSubmit} className="mt-2 flex items-center justify-center gap-2">
            <input
              type="time"
              value={customTime}
              onChange={(e) => setCustomTime(e.target.value)}
              className="p-2 rounded-xl border-2 border-[#F4A7B9] text-xs font-semibold text-[#8F455B] bg-[#FFF8F2] focus:outline-none focus:ring-2 focus:ring-[#EC7FA0]"
              required
            />
            <button
              type="submit"
              className="py-2 px-3 rounded-xl bg-[#EC7FA0] text-white text-xs font-semibold hover:bg-[#8F455B] transition-colors"
            >
              Set
            </button>
            <button
              type="button"
              onClick={() => setShowCustomTimeInput(false)}
              className="text-xs text-[#49363C]/60 hover:text-[#49363C]"
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
