import React from 'react';
import { SEASONS } from '../constants';

const SeasonalJapan: React.FC = () => {
  return (
    <section id="seasons" className="py-24 bg-paper-white dark:bg-night-bg transition-colors duration-500">
       <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-japan-red uppercase tracking-widest text-sm font-semibold">When to Visit</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-ink-black dark:text-white transition-colors">The Four Seasons</h2>
          <p className="mt-4 text-warm-gray text-lg max-w-2xl mx-auto">
            Japan is a country where the passing of time is celebrated. Each season brings entirely new landscapes, foods, and festivals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SEASONS.map((season) => (
            <div 
              key={season.name} 
              className={`${season.color} dark:bg-opacity-10 dark:border dark:border-white/10 rounded-2xl p-8 transition-transform hover:-translate-y-2 duration-300`}
            >
              <h3 className="font-serif text-2xl font-bold text-ink-black dark:text-white mb-1">{season.name}</h3>
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400 mb-4">{season.months}</p>
              
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-6 min-h-[80px]">
                {season.description}
              </p>

              <div className="border-t border-black/5 dark:border-white/10 pt-4">
                 <span className="block text-xs text-gray-500 mb-1">Must Do:</span>
                 <p className="font-medium text-ink-black dark:text-white">{season.activity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeasonalJapan;
