import React, { useState } from 'react';
import { REGIONS } from '../constants';
import { SavedItem, Region } from '../types';
import { MapPin, Heart, Sparkles, Map as MapIcon, Eye } from 'lucide-react';
import JapanMap from './JapanMap';
import WeatherWidget from './WeatherWidget';

interface RegionExploreProps {
  onSave: (item: SavedItem) => void;
  savedIds: string[];
}

const RegionExplore: React.FC<RegionExploreProps> = ({ onSave, savedIds }) => {
  const [activeRegion, setActiveRegion] = useState(REGIONS[1]); // Default to Tokyo
  const [showHiddenGems, setShowHiddenGems] = useState(false);
  const isSaved = savedIds.includes(activeRegion.id);

  const handleSave = () => {
    onSave({
      id: activeRegion.id,
      name: activeRegion.name,
      type: 'place',
      image: activeRegion.image
    });
  };

  const displayedHighlights = showHiddenGems ? activeRegion.hiddenGems : activeRegion.highlights;

  return (
    <section id="explore" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-paper-white dark:bg-night-bg transition-colors duration-500">
      <div className="mb-12 text-center">
        <span className="text-japan-red uppercase tracking-widest text-sm font-semibold">Destinations</span>
        <h2 className="font-serif text-4xl md:text-5xl mt-4 text-ink-black dark:text-white transition-colors">Explore the Map</h2>
        <div className="w-16 h-1 bg-japan-red mx-auto mt-6" />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
        {/* Interactive Map */}
        <div className="w-full lg:w-5/12 bg-white dark:bg-white/5 rounded-3xl p-4 shadow-lg border border-gray-100 dark:border-white/5">
          <JapanMap activeRegionId={activeRegion.id} onRegionSelect={setActiveRegion} />
          <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            <MapIcon size={16} className="inline mr-2" />
            Select a region on the map
          </div>
        </div>

        {/* Active Region Detail Card */}
        <div className="w-full lg:w-7/12">
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl group transition-all duration-500">
             <img 
               key={activeRegion.image} // Force re-render on image change for animation
               src={activeRegion.image} 
               alt={activeRegion.name}
               className="w-full h-full object-cover animate-fade-in"
             />
             
             <WeatherWidget regionName={activeRegion.name} season={activeRegion.bestSeason} />

             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                <div className="animate-fade-in">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2 text-white/80">
                      <MapPin size={16} />
                      <span className="text-sm uppercase tracking-wider">Japan • {activeRegion.name}</span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSave();
                      }}
                      className={`p-3 rounded-full backdrop-blur-md transition-all ${
                        isSaved 
                        ? 'bg-japan-red text-white scale-110' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <Heart size={20} className={isSaved ? "fill-white" : ""} />
                    </button>
                  </div>

                  <h3 className="text-5xl md:text-7xl font-serif text-white mb-2 leading-tight">
                    {activeRegion.name} 
                  </h3>
                  <div className="text-3xl opacity-60 font-japanese text-white mb-6">{activeRegion.japaneseName}</div>
                  
                  <p className="text-gray-200 text-lg leading-relaxed max-w-xl mb-8 line-clamp-3 md:line-clamp-none">
                    {activeRegion.description}
                  </p>
                  
                  {/* Toggle Highlights / Hidden Gems */}
                  <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                      <h4 className="text-white font-serif text-xl">
                        {showHiddenGems ? 'Hidden Gems' : 'Popular Spots'}
                      </h4>
                      <button 
                        onClick={() => setShowHiddenGems(!showHiddenGems)}
                        className="flex items-center gap-2 text-xs uppercase tracking-widest text-sakura-pink hover:text-white transition-colors"
                      >
                         {showHiddenGems ? <Eye size={14}/> : <Sparkles size={14}/>}
                         {showHiddenGems ? 'Show Popular' : 'Show Hidden Gems'}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {displayedHighlights.map((tag) => (
                        <span key={tag} className={`px-3 py-1 rounded-full text-xs border transition-all duration-300 ${
                          showHiddenGems 
                            ? 'bg-purple-500/20 border-purple-400/30 text-purple-100'
                            : 'bg-white/10 border-white/20 text-white'
                        }`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sakura-pink text-sm mt-6">
                    <span className="font-medium opacity-75">Best Season:</span> 
                    <span>{activeRegion.bestSeason}</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionExplore;
