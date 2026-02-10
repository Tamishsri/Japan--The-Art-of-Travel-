import React from 'react';
import { ETIQUETTE_RULES } from '../constants';

const Illustrations: Record<string, React.FC<{ className?: string }>> = {
  UserCheck: ({ className }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
       <circle cx="100" cy="100" r="90" className="fill-white dark:fill-white/5" />
       {/* Person Bowing */}
       <path d="M65 70 C 65 70, 85 70, 85 90 L 105 140 L 95 180" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="text-ink-black dark:text-white"/>
       <circle cx="70" cy="60" r="14" fill="currentColor" className="text-japan-red" />
       {/* Person Receiving Bow */}
       <path d="M135 70 C 135 70, 125 70, 125 90 L 125 150 L 135 180" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300 dark:text-gray-600"/>
       <circle cx="135" cy="60" r="14" fill="currentColor" className="text-gray-300 dark:text-gray-600" />
       {/* Bow lines */}
       <path d="M40 80 Q 50 100 40 120" stroke="#bc002d" strokeWidth="4" strokeDasharray="6 6" strokeLinecap="round"/>
    </svg>
  ),
  VolumeX: ({ className }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
       <circle cx="100" cy="100" r="90" className="fill-white dark:fill-white/5" />
       {/* Train Window */}
       <rect x="50" y="40" width="100" height="120" rx="10" stroke="currentColor" strokeWidth="6" className="text-gray-300 dark:text-gray-600"/>
       {/* Sleeping Zzz */}
       <path d="M130 70 L 150 70 L 130 90 L 150 90" stroke="#bc002d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M155 55 L 165 55 L 155 65 L 165 65" stroke="#bc002d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
       {/* Person Silhouette */}
       <path d="M70 160 Q 70 110 100 110 Q 130 110 130 160" fill="currentColor" className="text-ink-black dark:text-white"/>
    </svg>
  ),
  Ban: ({ className }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
       <circle cx="100" cy="100" r="90" className="fill-white dark:fill-white/5" />
       {/* Hand refusing (Palm out) */}
       <path d="M130 60 L 130 100 M 115 65 L 115 105 M 100 70 L 100 110 M 85 80 L 85 115" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-ink-black dark:text-white"/>
       <path d="M85 115 Q 85 140 130 140" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-ink-black dark:text-white"/>
       {/* Bill/Money */}
       <rect x="50" y="90" width="70" height="35" rx="2" fill="currentColor" className="text-gray-300 dark:text-gray-600" transform="rotate(-15 60 100)"/>
       {/* Cross */}
       <path d="M140 140 L 160 160 M 160 140 L 140 160" stroke="#bc002d" strokeWidth="6" strokeLinecap="round" />
    </svg>
  ),
  Footprints: ({ className }) => (
     <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
       <circle cx="100" cy="100" r="90" className="fill-white dark:fill-white/5" />
       {/* Tatami Mat Lines */}
       <line x1="40" y1="140" x2="160" y2="140" stroke="currentColor" strokeWidth="3" className="text-gray-300 dark:text-gray-600"/>
       <line x1="40" y1="160" x2="160" y2="160" stroke="currentColor" strokeWidth="3" className="text-gray-300 dark:text-gray-600"/>
       
       {/* Slippers */}
       <path d="M70 60 C 50 60 50 110 70 110 C 90 110 90 60 70 60 Z" fill="currentColor" className="text-japan-red"/>
       <path d="M70 65 C 85 65 85 90 70 90" fill="white" fillOpacity="0.3"/>
       
       <path d="M130 60 C 110 60 110 110 130 110 C 150 110 150 60 130 60 Z" fill="currentColor" className="text-japan-red"/>
       <path d="M130 65 C 145 65 145 90 130 90" fill="white" fillOpacity="0.3"/>
       
       {/* Arrow pointing to line */}
       <path d="M100 110 L 100 130 M 95 125 L 100 130 L 105 125" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-ink-black dark:text-white"/>
    </svg>
  ),
  Utensils: ({ className }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
       <circle cx="100" cy="100" r="90" className="fill-white dark:fill-white/5" />
       {/* Person Walking */}
       <path d="M90 150 L 100 120 L 110 150" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="text-ink-black dark:text-white"/>
       <path d="M100 120 L 100 80" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-ink-black dark:text-white"/>
       <circle cx="100" cy="65" r="14" fill="currentColor" className="text-ink-black dark:text-white" />
       
       {/* Arms holding food */}
       <path d="M100 90 L 120 100" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className="text-ink-black dark:text-white"/>
       
       {/* Dango stick */}
       <line x1="120" y1="100" x2="120" y2="70" stroke="#b45309" strokeWidth="4"/>
       <circle cx="120" cy="75" r="7" fill="#fca5a5"/>
       <circle cx="120" cy="88" r="7" fill="#fcd34d"/>
       <circle cx="120" cy="101" r="7" fill="#86efac"/>
       
       {/* NO sign */}
       <circle cx="120" cy="88" r="30" stroke="#bc002d" strokeWidth="5" fill="none" />
       <line x1="100" y1="110" x2="140" y2="65" stroke="#bc002d" strokeWidth="5" />
    </svg>
  )
};

const CulturalEtiquette: React.FC = () => {
  return (
    <section id="etiquette" className="py-24 bg-ink-black dark:bg-[#0a0a0a] text-paper-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2" fill="currentColor" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-japan-red uppercase tracking-widest text-sm font-semibold">Manners</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-white">Respect & Harmony</h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg font-light">
            Japan functions on 'Wa' (harmony). Understanding these simple unwritten rules will earn you respect and warmer smiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {/* Do's Column */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 border-b border-gray-800 pb-6">
              <div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center border border-green-500/30 text-green-400 font-serif text-xl italic">
                Do
              </div>
              <h3 className="text-3xl font-serif text-white">The Good Guest</h3>
            </div>
            
            <div className="grid gap-8">
              {ETIQUETTE_RULES.filter(r => r.type === 'do').map((rule, idx) => {
                const IllustrationComponent = Illustrations[rule.iconName] || Illustrations.UserCheck;
                return (
                  <div key={idx} className="group flex gap-6 items-center p-4 rounded-2xl hover:bg-white/5 transition-colors duration-300">
                    <div className="w-24 h-24 shrink-0 transition-transform duration-500 group-hover:scale-110">
                       <IllustrationComponent className="w-full h-full drop-shadow-2xl" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-white mb-2 group-hover:text-sakura-pink transition-colors">{rule.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{rule.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Don'ts Column */}
          <div className="space-y-12">
             <div className="flex items-center gap-4 border-b border-gray-800 pb-6">
              <div className="w-10 h-10 rounded-full bg-red-900/30 flex items-center justify-center border border-red-500/30 text-red-400 font-serif text-xl italic">
                Don't
              </div>
              <h3 className="text-3xl font-serif text-white">The Faux Pas</h3>
            </div>
            
            <div className="grid gap-8">
              {ETIQUETTE_RULES.filter(r => r.type === 'dont').map((rule, idx) => {
                 const IllustrationComponent = Illustrations[rule.iconName] || Illustrations.Ban;
                 return (
                  <div key={idx} className="group flex gap-6 items-center p-4 rounded-2xl hover:bg-white/5 transition-colors duration-300">
                    <div className="w-24 h-24 shrink-0 transition-transform duration-500 group-hover:scale-110">
                       <IllustrationComponent className="w-full h-full drop-shadow-2xl" />
                    </div>
                    <div>
                      <h4 className="font-serif text-xl text-white mb-2 group-hover:text-japan-red transition-colors">{rule.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{rule.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalEtiquette;