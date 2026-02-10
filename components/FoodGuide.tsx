import React from 'react';
import { FOOD_ITEMS } from '../constants';
import { SavedItem } from '../types';
import { Heart } from 'lucide-react';
import MustTryChecklist from './MustTryChecklist';

interface FoodGuideProps {
  onSave: (item: SavedItem) => void;
  savedIds: string[];
}

const FoodGuide: React.FC<FoodGuideProps> = ({ onSave, savedIds }) => {
  return (
    <section id="food" className="py-24 bg-paper-white dark:bg-night-bg relative overflow-hidden transition-colors duration-500">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sakura-pink rounded-full blur-3xl opacity-30 translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
             <span className="text-japan-red uppercase tracking-widest text-sm font-semibold">Gastronomy</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-3 text-ink-black dark:text-white">
              A Taste of Tradition
            </h2>
            <p className="mt-4 text-warm-gray text-lg">
              Japanese cuisine (Washoku) is celebrated for its seasonality, quality of ingredients, and presentation.
            </p>
          </div>
          <button className="hidden md:block text-ink-black dark:text-gray-300 border-b border-ink-black dark:border-gray-500 pb-1 hover:text-japan-red dark:hover:text-japan-red hover:border-japan-red transition-colors">
            View Full Food Guide
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
           {/* Food Cards - Takes up 2 columns */}
           <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {FOOD_ITEMS.map((item, index) => {
                 const isSaved = savedIds.includes(item.name);
                 return (
                  <div 
                    key={index}
                    className="group bg-white dark:bg-night-card p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-white/5 flex flex-col"
                  >
                    <div className="mb-6 flex justify-between items-start">
                      <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-xs font-medium tracking-wide text-gray-600 dark:text-gray-300">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-japan-red text-sm font-bold">{item.priceRange}</span>
                         <button 
                            onClick={() => onSave({id: item.name, name: item.name, type: 'food'})}
                            className={`transition-colors ${isSaved ? 'text-japan-red' : 'text-gray-300 dark:text-gray-600 hover:text-japan-red'}`}
                          >
                            <Heart size={18} className={isSaved ? "fill-japan-red" : ""} />
                          </button>
                      </div>
                    </div>
                    
                    <h3 className="font-serif text-2xl text-ink-black dark:text-white mb-1 group-hover:text-japan-red transition-colors">
                      {item.name}
                    </h3>
                    <p className="font-japanese text-sm text-gray-400 mb-4">{item.japaneseName}</p>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5">
                      <button className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2 group-hover:gap-3 transition-all dark:text-gray-300">
                        Where to eat <span className="text-japan-red">→</span>
                      </button>
                    </div>
                  </div>
                );
              })}
           </div>

           {/* Checklist - Takes up 1 column */}
           <div className="lg:col-span-1">
             <div className="sticky top-24">
                <MustTryChecklist onSave={onSave} savedIds={savedIds} />
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default FoodGuide;
