import React, { useState } from 'react';
import { PHRASES } from '../constants';
import { Volume2, MessageCircle } from 'lucide-react';

const LanguageCorner: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Greetings');
  
  const categories = Array.from(new Set(PHRASES.map(p => p.category)));
  const filteredPhrases = PHRASES.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 bg-sakura-pink/20 dark:bg-night-card relative overflow-hidden transition-colors duration-500">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-white dark:bg-white/10 rounded-full mb-4 shadow-sm">
             <MessageCircle className="text-japan-red" size={24} />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink-black dark:text-white mb-2">Essential Phrases</h2>
          <p className="text-gray-600 dark:text-gray-400">Speak a little local, get a lot of smiles.</p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-japan-red text-white shadow-md'
                  : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Phrase Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {filteredPhrases.map((phrase, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-black/30 p-6 rounded-2xl shadow-sm border border-transparent hover:border-japan-red/20 dark:hover:border-japan-red/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500">{phrase.english}</span>
                <button className="text-gray-300 hover:text-japan-red transition-colors" aria-label="Play pronunciation">
                  <Volume2 size={18} />
                </button>
              </div>
              <p className="font-japanese text-2xl text-ink-black dark:text-white font-medium mb-1">
                {phrase.japanese}
              </p>
              <p className="text-japan-red font-medium text-sm">
                "{phrase.pronunciation}"
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Kanji background */}
      <div className="absolute -bottom-10 -right-10 text-[200px] text-black/5 dark:text-white/5 font-japanese select-none pointer-events-none">
        旅
      </div>
    </section>
  );
};

export default LanguageCorner;
