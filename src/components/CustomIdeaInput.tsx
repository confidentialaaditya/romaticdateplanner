import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageSquareHeart } from 'lucide-react';

interface CustomIdeaInputProps {
  customIdea: string;
  onChangeIdea: (idea: string) => void;
  onNext: () => void;
}

export const CustomIdeaInput: React.FC<CustomIdeaInputProps> = ({
  customIdea,
  onChangeIdea,
  onNext,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customIdea.trim()) {
      onNext();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 2 • Custom Idea</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "Ooo tell me 👀"
        </h3>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-3xl bg-white border-2 border-[#F4A7B9]/60 shadow-md"
      >
        <div className="flex items-center gap-2 mb-3 text-[#8F455B]">
          <MessageSquareHeart className="w-5 h-5 text-[#EC7FA0]" />
          <span className="font-semibold text-base">Your Special Vision</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={customIdea}
            onChange={(e) => onChangeIdea(e.target.value)}
            placeholder="I wanna go somewhere with starry lights, soft music, and eat hot dessert..."
            rows={5}
            className="w-full p-4 rounded-2xl border-2 border-[#F4A7B9]/40 focus:border-[#EC7FA0] text-sm text-[#49363C] bg-[#FFF8F2] focus:outline-none focus:ring-2 focus:ring-[#EC7FA0]/30 resize-none leading-relaxed placeholder:text-[#49363C]/40"
            required
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#EC7FA0] to-[#F4A7B9] text-white font-bold text-base shadow-md shadow-[#EC7FA0]/20 flex items-center justify-center gap-2"
          >
            <span>Lock this idea 💕</span>
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};
