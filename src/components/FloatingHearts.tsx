import React, { useMemo } from 'react';

export const FloatingHearts: React.FC = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.floor(Math.random() * 16) + 10,
      left: Math.floor(Math.random() * 92) + 4,
      duration: Math.floor(Math.random() * 12) + 10,
      delay: Math.floor(Math.random() * 10),
      opacity: (Math.random() * 0.4 + 0.15).toFixed(2),
      char: ['♡', '✦', '🌸', '✨', '🎀'][i % 5],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute text-rose-300 animate-float opacity-40 transition-all duration-1000"
          style={{
            fontSize: `${h.size}px`,
            left: `${h.left}%`,
            top: `${(h.id * 7) % 90}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.char}
        </div>
      ))}
    </div>
  );
};
