import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface EnvelopeAnimationProps {
  onAnimationComplete: () => void;
}

export const EnvelopeAnimation: React.FC<EnvelopeAnimationProps> = ({
  onAnimationComplete,
}) => {
  useEffect(() => {
    // Trigger heart confetti blast at phase 7 of envelope flight
    const timer = setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F4A7B9', '#EC7FA0', '#8F455B', '#FFF8F2', '#FF69B4'],
        shapes: ['circle'],
        scalar: 1.2,
      });
    }, 2000);

    const completeTimer = setTimeout(() => {
      onAnimationComplete();
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onAnimationComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#FFF8F2]/90 backdrop-blur-md flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="relative w-72 sm:w-80 h-96 flex flex-col items-center justify-center">
        {/* Phase 1 & 2: Letter folding down into Envelope */}
        <motion.div
          initial={{ y: -80, scale: 0.9, opacity: 1 }}
          animate={{
            y: [ -80, 20, 20, 20, -400 ],
            scale: [ 0.9, 0.6, 0.5, 0.5, 0.2 ],
            opacity: [ 1, 1, 1, 1, 0 ],
          }}
          transition={{
            duration: 2.6,
            times: [0, 0.35, 0.6, 0.75, 1],
            ease: 'easeInOut',
          }}
          className="z-20 w-64 p-4 rounded-2xl bg-white border-2 border-[#F4A7B9] shadow-lg text-center pointer-events-none"
        >
          <div className="text-2xl mb-1">💌</div>
          <p className="font-serif-romantic text-lg font-bold text-[#8F455B]">
            Our Little Date Request
          </p>
          <p className="text-xs text-[#EC7FA0]">Sealing with extra love...</p>
        </motion.div>

        {/* Phase 3, 4, 5, 6, 7: Envelope body + Flap + Seal + Flight */}
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.9 }}
          animate={{
            y: [ 60, 0, 0, 0, -600 ],
            scale: [ 0.9, 1, 1.05, 1, 0.4 ],
            opacity: [ 0, 1, 1, 1, 0 ],
            rotate: [ 0, 0, -4, 4, 0 ],
          }}
          transition={{
            duration: 2.6,
            times: [ 0, 0.3, 0.65, 0.8, 1 ],
            ease: 'easeInOut',
          }}
          className="z-10 w-72 h-48 rounded-2xl bg-[#FCE7EC] border-4 border-[#F4A7B9] shadow-2xl relative flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Envelope Top Flap closing animation */}
          <motion.div
            initial={{ rotateX: 180 }}
            animate={{ rotateX: [180, 180, 0, 0] }}
            transition={{ duration: 2.6, times: [0, 0.35, 0.55, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-0 inset-x-0 h-24 bg-[#F4A7B9] rounded-b-3xl border-b-2 border-[#EC7FA0] z-20"
          />

          {/* Heart Seal Stamp */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 0, 1.3, 1], opacity: [0, 0, 1, 1] }}
            transition={{ duration: 2.6, times: [0, 0.55, 0.68, 1] }}
            className="z-30 w-12 h-12 rounded-full bg-[#EC7FA0] border-2 border-white shadow-md flex items-center justify-center text-white text-xl"
          >
            💖
          </motion.div>

          <p className="z-10 font-serif-romantic text-sm text-[#8F455B] font-bold mt-2">
            Sending love letter...
          </p>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-serif-romantic text-xl text-[#8F455B] font-semibold mt-4"
      >
        Sending your date request… 💌
      </motion.p>
    </div>
  );
};
