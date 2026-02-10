import React from 'react';
import { ArrowDown, Play } from 'lucide-react';

interface HeroProps {
  onWatchVideo?: () => void;
  onExploreClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onWatchVideo, onExploreClick }) => {
  return (
    <header className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] hover:scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2070&auto=format&fit=crop')`, // Mt Fuji creative commons
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-paper-white/90 dark:to-night-bg/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <div className="animate-fade-in space-y-6 max-w-3xl">
          <p className="text-white/90 text-sm md:text-base tracking-[0.3em] uppercase mb-4">
            Discover the Land of the Rising Sun
          </p>
          <h1 className="font-serif text-5xl md:text-8xl text-white font-medium tracking-tight leading-tight">
            Japan isn't a place <br />
            <span className="italic font-light">it's a feeling.</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light mt-6 max-w-xl mx-auto leading-relaxed">
            From the neon pulse of Tokyo to the silent shrines of Kyoto. 
            Experience a journey that lingers in your soul long after you leave.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <button 
              onClick={onExploreClick}
              className="px-8 py-3 bg-white text-ink-black rounded-full font-medium hover:bg-gray-100 transition-colors duration-300"
            >
              Explore Regions
            </button>
            <button 
              onClick={onWatchVideo}
              className="px-8 py-3 border border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm flex items-center gap-2"
            >
              <Play size={16} fill="currentColor" />
              Watch Video
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-ink-black/60 dark:text-white/60 animate-bounce cursor-pointer" onClick={onExploreClick}>
        <ArrowDown size={24} />
      </div>
    </header>
  );
};

export default Hero;
