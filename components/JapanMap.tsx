import React from 'react';
import { REGIONS } from '../constants';
import { Region } from '../types';

interface JapanMapProps {
  activeRegionId: string;
  onRegionSelect: (region: Region) => void;
}

const JapanMap: React.FC<JapanMapProps> = ({ activeRegionId, onRegionSelect }) => {
  return (
    <div className="relative w-full aspect-[3/4] md:aspect-square lg:aspect-[4/5] max-h-[600px] select-none">
      {/* Abstract Japan Map SVG */}
      <svg
        viewBox="0 0 500 600"
        className="w-full h-full drop-shadow-xl filter"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hokkaido */}
        <path
          d="M360 40 C 340 50, 340 100, 360 120 C 400 130, 440 90, 420 50 Z"
          className="fill-gray-200 dark:fill-white/10 stroke-white dark:stroke-white/5 stroke-2"
        />
        
        {/* Honshu (Main Island) - Stylized Arc */}
        <path
          d="M350 140 Q 320 200, 250 250 T 150 350 L 180 380 Q 280 280, 380 160 Z"
          className="fill-gray-200 dark:fill-white/10 stroke-white dark:stroke-white/5 stroke-2"
        />
        
        {/* Shikoku */}
        <path
          d="M180 390 C 160 390, 160 420, 190 420 C 220 410, 210 390, 180 390 Z"
          className="fill-gray-200 dark:fill-white/10 stroke-white dark:stroke-white/5 stroke-2"
        />

        {/* Kyushu */}
        <path
          d="M130 380 C 100 380, 80 430, 110 460 C 140 450, 150 400, 130 380 Z"
          className="fill-gray-200 dark:fill-white/10 stroke-white dark:stroke-white/5 stroke-2"
        />

        {/* Okinawa */}
        <path
          d="M60 520 C 40 530, 50 550, 80 540 C 90 530, 70 510, 60 520 Z"
          className="fill-gray-200 dark:fill-white/10 stroke-white dark:stroke-white/5 stroke-2"
        />
      </svg>

      {/* Interactive Region Dots */}
      {REGIONS.map((region) => {
        const isActive = activeRegionId === region.id;
        return (
          <button
            key={region.id}
            onClick={() => onRegionSelect(region)}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-500 focus:outline-none`}
            style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
          >
            {/* Ripple Effect */}
            <span className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
              isActive ? 'bg-japan-red' : 'bg-transparent group-hover:bg-japan-red/50'
            } w-full h-full`}></span>
            
            {/* The Dot */}
            <div className={`relative flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full shadow-lg border-2 transition-all duration-300 ${
              isActive 
                ? 'bg-japan-red border-white scale-125' 
                : 'bg-white dark:bg-gray-800 border-japan-red/30 group-hover:border-japan-red'
            }`}>
              {isActive && <div className="w-2 h-2 bg-white rounded-full" />}
            </div>

            {/* Label */}
            <div className={`absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md shadow-md transition-all duration-300 ${
              isActive 
                ? 'bg-ink-black text-white dark:bg-white dark:text-ink-black opacity-100 translate-y-0' 
                : 'bg-white/80 dark:bg-black/50 text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2'
            }`}>
              {region.name}
            </div>
          </button>
        );
      })}

      <div className="absolute bottom-4 right-4 text-[10px] text-gray-400 font-mono">
        *Stylized Map
      </div>
    </div>
  );
};

export default JapanMap;
