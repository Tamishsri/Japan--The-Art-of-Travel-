import React, { useEffect, useState } from 'react';

const SakuraOverlay: React.FC = () => {
  const [petals, setPetals] = useState<number[]>([]);

  useEffect(() => {
    // Initialize a set number of petals
    const petalCount = 15;
    const newPetals = Array.from({ length: petalCount }, (_, i) => i);
    setPetals(newPetals);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden h-full w-full">
      {petals.map((id) => {
        // Randomize animation properties for organic feel
        const left = `${Math.random() * 100}%`;
        const animationDuration = `${Math.random() * 10 + 10}s`;
        const animationDelay = `${Math.random() * 5}s`;
        const size = `${Math.random() * 10 + 10}px`;
        
        return (
          <div
            key={id}
            className="absolute top-[-10%] opacity-70"
            style={{
              left,
              width: size,
              height: size,
              animation: `fall ${animationDuration} linear infinite`,
              animationDelay,
            }}
          >
             <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 0C15 0 16.5 9 24 12C31.5 15 25.5 24 15 30C4.5 24 -1.5 15 6 12C13.5 9 15 0 15 0Z" fill="#FBCFE8" />
             </svg>
          </div>
        );
      })}
      <style>{`
        @keyframes fall {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.8;
          }
          100% {
            transform: translate(100px, 110vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default SakuraOverlay;
