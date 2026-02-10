import React from 'react';
import { MUST_TRY_LIST } from '../constants';
import { SavedItem } from '../types';
import { CheckSquare, Square, Trophy } from 'lucide-react';

interface MustTryChecklistProps {
  onSave: (item: SavedItem) => void;
  savedIds: string[];
}

const MustTryChecklist: React.FC<MustTryChecklistProps> = ({ onSave, savedIds }) => {
  const handleToggle = (item: typeof MUST_TRY_LIST[0]) => {
    onSave({
      id: item.id,
      name: item.label,
      type: 'experience',
      image: undefined, // Could add generic images later
      notes: 'Completed!'
    });
  };

  const progress = Math.round((savedIds.filter(id => MUST_TRY_LIST.some(i => i.id === id)).length / MUST_TRY_LIST.length) * 100);

  return (
    <div className="bg-white dark:bg-white/5 rounded-3xl p-8 border border-gray-100 dark:border-white/10 shadow-lg relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-japan-red/5 rounded-full blur-3xl" />

      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="p-3 bg-japan-red/10 rounded-full text-japan-red">
          <Trophy size={24} />
        </div>
        <div>
           <h3 className="font-serif text-2xl text-ink-black dark:text-white">Japan Bucket List</h3>
           <p className="text-sm text-gray-500 dark:text-gray-400">Must-do experiences before you leave.</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs font-medium uppercase tracking-wider mb-2 text-gray-500 dark:text-gray-400">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-japan-red transition-all duration-1000 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-3 relative z-10">
        {MUST_TRY_LIST.map((item) => {
          const isChecked = savedIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handleToggle(item)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 text-left group ${
                isChecked 
                  ? 'bg-japan-red/5 border border-japan-red/20' 
                  : 'hover:bg-gray-50 dark:hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className={`shrink-0 transition-colors ${isChecked ? 'text-japan-red' : 'text-gray-300 group-hover:text-gray-400'}`}>
                {isChecked ? <CheckSquare size={24} /> : <Square size={24} />}
              </div>
              <span className={`font-medium transition-colors ${
                isChecked ? 'text-ink-black dark:text-white line-through opacity-70' : 'text-gray-600 dark:text-gray-300'
              }`}>
                {item.label}
              </span>
              <span className="ml-auto text-[10px] uppercase tracking-wider text-gray-400 border border-gray-200 dark:border-white/10 px-2 py-1 rounded-full">
                {item.category}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MustTryChecklist;
