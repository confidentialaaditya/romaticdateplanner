import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BHUBANESWAR_PLACES } from '../data/bhubaneswarPlaces';
import type { Place, MoodId, DateTypeId } from '../types';
import { MapPin, Star, Heart, ExternalLink, Sparkles, Check, Edit3 } from 'lucide-react';

interface PlaceSelectorProps {
  mood: MoodId | null;
  dateType: DateTypeId | null;
  selectedPlace: Place | null;
  customPlace: string;
  onSelectPlace: (place: Place) => void;
  onSetCustomPlace: (customPlaceName: string) => void;
}

export const PlaceSelector: React.FC<PlaceSelectorProps> = ({
  mood,
  dateType,
  selectedPlace,
  customPlace,
  onSelectPlace,
  onSetCustomPlace,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [isCustomMode, setIsCustomMode] = useState(Boolean(customPlace && !selectedPlace));
  const [customInput, setCustomInput] = useState(customPlace || '');

  // Filter places dynamically based on mood and dateType
  const filteredPlaces = useMemo(() => {
    let list = [...BHUBANESWAR_PLACES];

    if (dateType === 'just_us') {
      return list.filter((p) => p.isStaycation || p.category.includes('just_us'));
    }

    if (dateType) {
      const typeMatches = list.filter((p) => p.category.includes(dateType));
      if (typeMatches.length > 0) {
        list = typeMatches;
      }
    }

    if (mood) {
      const moodMatches = list.filter((p) => p.moods.includes(mood));
      if (moodMatches.length > 0) {
        // Boost mood matching places to top
        list.sort((a, b) => (b.moods.includes(mood) ? 1 : 0) - (a.moods.includes(mood) ? 1 : 0));
      }
    }

    return list;
  }, [mood, dateType]);

  const displayedPlaces = showAll ? filteredPlaces : filteredPlaces.slice(0, 4);

  const handleSaveCustomPlace = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      onSetCustomPlace(customInput.trim());
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 5 • The Spot</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "Where should we disappear to? 📍"
        </h3>
        <p className="text-xs text-[#49363C]/70 mt-1">
          Curated romantic spots in Bhubaneswar, Odisha
        </p>
      </div>

      {/* Toggle between Curated and Custom Place */}
      <div className="flex bg-white/80 p-1 rounded-2xl border border-[#F4A7B9]/40 mb-5 shadow-2xs">
        <button
          onClick={() => setIsCustomMode(false)}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
            !isCustomMode
              ? 'bg-[#EC7FA0] text-white shadow-2xs'
              : 'text-[#8F455B] hover:text-[#EC7FA0]'
          }`}
        >
          Curated Spots ✨
        </button>
        <button
          onClick={() => setIsCustomMode(true)}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
            isCustomMode
              ? 'bg-[#EC7FA0] text-white shadow-2xs'
              : 'text-[#8F455B] hover:text-[#EC7FA0]'
          }`}
        >
          I have somewhere in mind 💭
        </button>
      </div>

      {!isCustomMode ? (
        <div className="space-y-4">
          {displayedPlaces.map((place, idx) => {
            const isSelected = selectedPlace?.id === place.id;

            return (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`rounded-3xl border-2 overflow-hidden transition-all bg-white shadow-xs relative ${
                  isSelected
                    ? 'border-[#EC7FA0] shadow-md shadow-[#EC7FA0]/20 ring-2 ring-[#EC7FA0]/40'
                    : 'border-[#F4A7B9]/30 hover:border-[#F4A7B9]/60'
                }`}
              >
                {/* Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-[#FCE7EC]">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Vibe Tag Badge */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-[#8F455B] shadow-2xs border border-white/40">
                    {place.vibeTag}
                  </span>

                  {/* Rating Tag */}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-md text-amber-300 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-300 stroke-amber-300" />
                    <span>{place.rating}</span>
                  </span>

                  {/* Name & Area Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h4 className="font-serif-romantic text-2xl font-bold leading-tight">
                      {place.name}
                    </h4>
                    <p className="text-xs text-white/90 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#F4A7B9]" />
                      <span>{place.area}</span>
                    </p>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-4">
                  <p className="text-xs text-[#49363C]/80 mb-3 leading-relaxed">
                    {place.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#FCE7EC]">
                    {/* View on Maps Link */}
                    <a
                      href={place.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8F455B] hover:text-[#EC7FA0] transition-colors py-1.5 px-3 rounded-xl bg-[#FFF8F2] border border-[#F4A7B9]/30"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#EC7FA0]" />
                      <span>View on Maps</span>
                      <ExternalLink className="w-3 h-3 text-[#49363C]/50" />
                    </a>

                    {/* Select Place Button */}
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onSelectPlace(place)}
                      className={`py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#EC7FA0] text-white shadow-xs'
                          : 'bg-[#FCE7EC] text-[#8F455B] hover:bg-[#F4A7B9] hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Selected ♡</span>
                        </>
                      ) : (
                        <>
                          <Heart className="w-3.5 h-3.5" />
                          <span>Select this place</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Show More Button */}
          {filteredPlaces.length > 4 && (
            <div className="text-center pt-2">
              <button
                onClick={() => setShowAll(!showAll)}
                className="text-xs font-semibold text-[#8F455B] hover:text-[#EC7FA0] transition-colors py-2 px-4 rounded-full bg-white border border-[#F4A7B9]/40 shadow-2xs"
              >
                {showAll ? 'Show fewer options' : `Show me more (${filteredPlaces.length - 4} more)`}
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Custom Place Mode Input */
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 rounded-3xl bg-white border-2 border-[#F4A7B9]/60 shadow-xs"
        >
          <div className="flex items-center gap-2 mb-3 text-[#8F455B]">
            <Edit3 className="w-4 h-4 text-[#EC7FA0]" />
            <h4 className="font-serif-romantic text-xl font-bold">
              Where do you wanna go? 💭
            </h4>
          </div>
          <p className="text-xs text-[#49363C]/75 mb-4">
            Type any specific café, restaurant, street food spot, or favorite secret place in Bhubaneswar:
          </p>

          <form onSubmit={handleSaveCustomPlace} className="space-y-3">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. Mocha Patia, KIIT food street, or secret terrace spot..."
              className="w-full p-3.5 rounded-2xl border-2 border-[#F4A7B9]/60 focus:border-[#EC7FA0] text-sm text-[#49363C] bg-[#FFF8F2] focus:outline-none focus:ring-2 focus:ring-[#EC7FA0]/30"
              required
            />
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#EC7FA0] text-white font-semibold text-sm shadow-xs hover:bg-[#8F455B] transition-colors flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Use this place 💕</span>
            </button>
          </form>
        </motion.div>
      )}
    </div>
  );
};
