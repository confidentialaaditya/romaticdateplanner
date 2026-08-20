import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BHUBANESWAR_PLACES } from '../data/bhubaneswarPlaces';
import type { Place, DatePlanState } from '../types';
import { Wand2, Dices, Heart, Sparkles, ArrowDown } from 'lucide-react';

interface SurpriseGeneratorProps {
  onAcceptSurprise: (surprisePlan: Partial<DatePlanState>) => void;
  onBackToNormal: () => void;
}

interface SurpriseCombo {
  activity: string;
  activityEmoji: string;
  place: Place;
  timeSlot: string;
  timePeriod: 'morning' | 'afternoon' | 'evening' | 'night';
  itinerary: { step: string; icon: string }[];
}

export const SurpriseGenerator: React.FC<SurpriseGeneratorProps> = ({
  onAcceptSurprise,
  onBackToNormal,
}) => {
  const [isShuffling, setIsShuffling] = useState(true);
  const [shuffleIndex, setShuffleIndex] = useState(0);
  const [currentCombo, setCurrentCombo] = useState<SurpriseCombo | null>(null);

  const generateRandomCombo = (): SurpriseCombo => {
    const randomPlace = BHUBANESWAR_PLACES[Math.floor(Math.random() * BHUBANESWAR_PLACES.length)];
    const timeSlots = ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM'];
    const randomTime = timeSlots[Math.floor(Math.random() * timeSlots.length)];

    const activities = [
      { name: 'Coffee & Endless Yapping', emoji: '☕' },
      { name: 'Popcorn & Movie Kisses', emoji: '🎬' },
      { name: 'Sunset Hill Walk & Chai', emoji: '🌅' },
      { name: 'Candlelight Main-Character Dinner', emoji: '🍝' },
      { name: 'Arcade Battles & Ice Cream', emoji: '🎢' },
      { name: 'Momo & Street Food Crawl', emoji: '🌮' },
    ];
    const act = activities[Math.floor(Math.random() * activities.length)];

    return {
      activity: act.name,
      activityEmoji: act.emoji,
      place: randomPlace,
      timeSlot: randomTime,
      timePeriod: 'evening',
      itinerary: [
        { step: `${act.name}`, icon: act.emoji },
        { step: `Sunset & breeze at ${randomPlace.area}`, icon: '🌅' },
        { step: `Delicious treats at ${randomPlace.name}`, icon: '😋' },
      ],
    };
  };

  const handleShuffle = () => {
    setIsShuffling(true);
    let count = 0;
    const interval = setInterval(() => {
      setShuffleIndex((prev) => prev + 1);
      count++;
      if (count > 12) {
        clearInterval(interval);
        setCurrentCombo(generateRandomCombo());
        setIsShuffling(false);
      }
    }, 100);
  };

  useEffect(() => {
    handleShuffle();
  }, []);

  const handleAccept = () => {
    if (currentCombo) {
      // Pick next Saturday or upcoming date
      const d = new Date();
      d.setDate(d.getDate() + 2);
      const dateStr = d.toISOString().split('T')[0];

      onAcceptSurprise({
        mood: 'crazy',
        dateType: 'surprise',
        selectedDate: dateStr,
        selectedTimePeriod: currentCombo.timePeriod,
        selectedTimeSlot: currentCombo.timeSlot,
        selectedPlace: currentCombo.place,
        isSurpriseItinerary: true,
        surpriseItinerary: {
          activity: currentCombo.activity,
          place: currentCombo.place,
          time: currentCombo.timeSlot,
        },
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4 text-center">
      <div className="mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Surprise Generator ✨</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "Plotting something hehe… ✨"
        </h3>
      </div>

      {/* Shuffling Card Display */}
      <div className="relative min-h-[360px] flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          {isShuffling ? (
            <motion.div
              key={shuffleIndex}
              initial={{ scale: 0.9, opacity: 0.7, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 3 }}
              exit={{ scale: 0.9, opacity: 0.7, rotate: -3 }}
              transition={{ duration: 0.08 }}
              className="w-full p-8 rounded-3xl bg-gradient-to-br from-[#FCE7EC] via-white to-[#F4A7B9]/30 border-4 border-[#EC7FA0] shadow-xl flex flex-col items-center justify-center space-y-4"
            >
              <Dices className="w-12 h-12 text-[#EC7FA0] animate-spin" style={{ animationDuration: '0.8s' }} />
              <p className="font-serif-romantic text-2xl font-bold text-[#8F455B]">
                Shuffling romantic cards... 🎲
              </p>
              <div className="flex gap-2">
                <span className="text-3xl animate-bounce">☕</span>
                <span className="text-3xl animate-bounce delay-100">🎬</span>
                <span className="text-3xl animate-bounce delay-200">🌅</span>
              </div>
            </motion.div>
          ) : currentCombo ? (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="w-full p-6 rounded-3xl bg-white border-2 border-[#EC7FA0] shadow-lg relative overflow-hidden"
            >
              {/* Top Badge */}
              <div className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#FCE7EC] text-[#8F455B] text-xs font-bold mb-4 shadow-2xs">
                <Wand2 className="w-3.5 h-3.5 text-[#EC7FA0]" />
                <span>Your Little Adventure ✨</span>
              </div>

              {/* Itinerary Flow Cards */}
              <div className="space-y-2 mb-6">
                {currentCombo.itinerary.map((item, i) => (
                  <React.Fragment key={i}>
                    <div className="p-3 rounded-2xl bg-[#FFF8F2] border border-[#F4A7B9]/40 flex items-center justify-between shadow-2xs">
                      <div className="flex items-center gap-3 text-left">
                        <span className="text-2xl p-1.5 bg-white rounded-xl shadow-2xs">{item.icon}</span>
                        <span className="font-semibold text-sm text-[#49363C]">{item.step}</span>
                      </div>
                    </div>
                    {i < currentCombo.itinerary.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <ArrowDown className="w-4 h-4 text-[#EC7FA0]" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Place Card Highlight */}
              <div className="p-3 rounded-2xl bg-[#FCE7EC]/50 border border-[#F4A7B9]/40 flex items-center gap-3 text-left mb-6">
                <img
                  src={currentCombo.place.image}
                  alt={currentCombo.place.name}
                  className="w-14 h-14 rounded-xl object-cover border border-white"
                />
                <div>
                  <h5 className="font-bold text-sm text-[#8F455B]">{currentCombo.place.name}</h5>
                  <p className="text-xs text-[#49363C]/80">{currentCombo.place.area}</p>
                  <p className="text-[10px] text-[#EC7FA0] font-semibold">⏰ {currentCombo.timeSlot}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2.5">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleAccept}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#EC7FA0] to-[#F4A7B9] text-white font-bold text-base shadow-md shadow-[#EC7FA0]/25 flex items-center justify-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>This one! 💕</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleShuffle}
                  className="w-full py-2.5 rounded-2xl bg-white text-[#8F455B] font-semibold text-sm border-2 border-[#F4A7B9]/50 hover:bg-[#FCE7EC]/60 transition-colors flex items-center justify-center gap-2"
                >
                  <Dices className="w-4 h-4 text-[#EC7FA0]" />
                  <span>Shuffle again 🎲</span>
                </motion.button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="mt-4">
        <button
          onClick={onBackToNormal}
          className="text-xs text-[#8F455B]/70 hover:text-[#8F455B] underline"
        >
          Or build custom plan step-by-step
        </button>
      </div>
    </div>
  );
};
