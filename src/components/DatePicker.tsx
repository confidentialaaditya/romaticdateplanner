import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Sparkles, X } from 'lucide-react';

interface DatePickerProps {
  selectedDate: string | null; // ISO string format YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
}

interface DayItem {
  dateStr: string;
  dayName: string;
  dayNumber: string;
  monthName: string;
  isWeekend: boolean;
  isToday: boolean;
  fullFormatted: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  selectedDate,
  onSelectDate,
}) => {
  const [showFullCalendarModal, setShowFullCalendarModal] = useState(false);

  // Generate upcoming 14 days starting today
  const days: DayItem[] = useMemo(() => {
    const list: DayItem[] = [];
    const today = new Date();

    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);

      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
      const dayNumber = String(d.getDate()).padStart(2, '0');
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      const dayOfWeek = d.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isToday = i === 0;

      const dateStr = d.toISOString().split('T')[0];
      const fullFormatted = d.toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      list.push({
        dateStr,
        dayName,
        dayNumber,
        monthName,
        isWeekend,
        isToday,
        fullFormatted,
      });
    }

    return list;
  }, []);

  const handleCustomCalendarSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      onSelectDate(e.target.value);
      setShowFullCalendarModal(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 3 • The Date</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "When are we doing this? 💕"
        </h3>
      </div>

      {/* Horizontal Scrollable Day Cards */}
      <div className="flex gap-3 overflow-x-auto pb-4 pt-1 px-1 scrollbar-thin snap-x snap-mandatory">
        {days.map((item) => {
          const isSelected = selectedDate === item.dateStr;

          return (
            <motion.button
              key={item.dateStr}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectDate(item.dateStr)}
              className={`snap-center flex-shrink-0 w-24 py-4 px-3 rounded-2xl border-2 transition-all flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xs ${
                isSelected
                  ? 'bg-gradient-to-b from-[#EC7FA0] to-[#8F455B] text-white border-[#EC7FA0] shadow-md shadow-[#EC7FA0]/30 scale-105'
                  : item.isWeekend
                  ? 'bg-[#FCE7EC]/90 border-[#F4A7B9]/60 text-[#49363C] hover:bg-[#FCE7EC]'
                  : 'bg-white/80 border-[#F4A7B9]/30 text-[#49363C] hover:bg-white'
              }`}
            >
              {item.isWeekend && !isSelected && (
                <span className="absolute top-1 text-[9px] font-bold tracking-wider text-[#EC7FA0] uppercase">
                  Weekend ✨
                </span>
              )}
              {item.isToday && !isSelected && (
                <span className="absolute top-1 text-[9px] font-bold tracking-wider text-rose-500 uppercase">
                  Today 💕
                </span>
              )}

              <span
                className={`text-xs font-bold tracking-wider ${
                  isSelected ? 'text-white/90' : 'text-[#8F455B]/70'
                }`}
              >
                {item.dayName}
              </span>

              <span
                className={`font-serif-romantic text-3xl font-bold my-0.5 ${
                  isSelected ? 'text-white' : 'text-[#8F455B]'
                }`}
              >
                {item.dayNumber}
              </span>

              <span
                className={`text-xs font-semibold ${
                  isSelected ? 'text-white/90' : 'text-[#49363C]/80'
                }`}
              >
                {item.monthName}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Date Summary pill */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FCE7EC] text-[#8F455B] text-sm font-semibold border border-[#F4A7B9]/50 shadow-2xs">
            <span>Selected:</span>
            <span>
              {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </span>
            <span>💕</span>
          </span>
        </motion.div>
      )}

      {/* Pick Another Date CTA Button */}
      <div className="mt-5 text-center">
        <button
          onClick={() => setShowFullCalendarModal(true)}
          className="inline-flex items-center gap-2 text-[#8F455B] font-medium text-sm hover:text-[#EC7FA0] transition-colors py-2 px-4 rounded-xl bg-white/60 border border-[#F4A7B9]/40 hover:bg-white shadow-2xs"
        >
          <CalendarIcon className="w-4 h-4 text-[#EC7FA0]" />
          <span>Pick another date</span>
        </button>
      </div>

      {/* Full Calendar Modal */}
      <AnimatePresence>
        {showFullCalendarModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border-2 border-[#F4A7B9]/60 relative text-center"
            >
              <button
                onClick={() => setShowFullCalendarModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-[#FCE7EC] text-[#8F455B] hover:bg-[#F4A7B9] hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <h4 className="font-serif-romantic text-2xl font-bold text-[#8F455B] mb-2">
                Choose Any Future Date 📅
              </h4>
              <p className="text-xs text-[#49363C]/70 mb-4">
                Select your special romantic day from the calendar below:
              </p>

              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={selectedDate || ''}
                onChange={handleCustomCalendarSelect}
                className="w-full p-3.5 rounded-2xl border-2 border-[#F4A7B9] text-[#8F455B] font-semibold text-center focus:outline-none focus:ring-2 focus:ring-[#EC7FA0] bg-[#FFF8F2] cursor-pointer"
              />

              <div className="mt-5">
                <button
                  onClick={() => setShowFullCalendarModal(false)}
                  className="w-full py-2.5 rounded-xl bg-[#FCE7EC] text-[#8F455B] font-semibold text-sm hover:bg-[#F4A7B9] hover:text-white transition-all"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
