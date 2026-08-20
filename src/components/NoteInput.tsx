import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, HeartHandshake } from 'lucide-react';

interface NoteInputProps {
  optionalMessage: string;
  onChangeMessage: (msg: string) => void;
  onNext: () => void;
}

export const NoteInput: React.FC<NoteInputProps> = ({
  optionalMessage,
  onChangeMessage,
  onNext,
}) => {
  const samplePrompts = [
    'Wear something cute 👀',
    'No questions. Just be ready 😭',
    'Don’t be late hehe 💕',
    'Bring your cutest smile 🌸',
  ];

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4">
      <div className="text-center mb-6">
        <p className="text-sm font-medium text-[#EC7FA0] tracking-wide flex items-center justify-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 6 • Secret Note</span>
          <Sparkles className="w-3.5 h-3.5" />
        </p>
        <h3 className="font-serif-romantic text-3xl sm:text-4xl text-[#8F455B] font-bold">
          "Anything you wanna tell me? 💌"
        </h3>
        <p className="text-xs text-[#49363C]/70 mt-1">
          (This is optional, but extra cute!)
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-3xl bg-white border-2 border-[#F4A7B9]/60 shadow-md"
      >
        <div className="flex items-center gap-2 mb-3 text-[#8F455B]">
          <HeartHandshake className="w-5 h-5 text-[#EC7FA0]" />
          <span className="font-semibold text-base">Add a little love note</span>
        </div>

        <textarea
          value={optionalMessage}
          onChange={(e) => onChangeMessage(e.target.value)}
          placeholder="Wear something cute 👀, or no questions just be ready..."
          rows={4}
          className="w-full p-4 rounded-2xl border-2 border-[#F4A7B9]/40 focus:border-[#EC7FA0] text-sm text-[#49363C] bg-[#FFF8F2] focus:outline-none focus:ring-2 focus:ring-[#EC7FA0]/30 resize-none leading-relaxed placeholder:text-[#49363C]/40 mb-3"
        />

        {/* Quick Sample Prompts */}
        <div className="mb-5">
          <p className="text-[11px] text-[#8F455B] font-semibold uppercase tracking-wider mb-2">
            Tap a quick prompt:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {samplePrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => onChangeMessage(prompt)}
                className="text-xs py-1 px-2.5 rounded-full bg-[#FCE7EC] text-[#8F455B] border border-[#F4A7B9]/40 hover:bg-[#F4A7B9] hover:text-white transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#EC7FA0] to-[#F4A7B9] text-white font-bold text-base shadow-md shadow-[#EC7FA0]/20 flex items-center justify-center gap-2"
        >
          <span>See our plan 💕</span>
        </motion.button>
      </motion.div>
    </div>
  );
};
