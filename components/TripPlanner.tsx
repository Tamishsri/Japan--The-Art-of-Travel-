import React, { useState } from 'react';
import { Trash2, MapPin, Utensils, Edit2, Check, X, Heart } from 'lucide-react';
import { SavedItem } from '../types';

interface TripPlannerProps {
  savedItems: SavedItem[];
  removeItem: (id: string) => void;
  updateNote: (id: string, note: string) => void;
}

const TripPlanner: React.FC<TripPlannerProps> = ({ savedItems, removeItem, updateNote }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState('');

  const startEditing = (item: SavedItem) => {
    setEditingId(item.id);
    setTempNote(item.notes || '');
  };

  const saveNote = (id: string) => {
    updateNote(id, tempNote);
    setEditingId(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setTempNote('');
  };

  if (savedItems.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 text-center space-y-4 p-8">
        <Heart size={48} className="opacity-20" />
        <p>Your itinerary is empty.<br/>Heart items to add them here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-1">
      {savedItems.map((item) => (
        <div 
          key={item.id} 
          className="bg-white dark:bg-black/30 p-4 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all group"
        >
          <div className="flex gap-4 items-start">
            {/* Image / Icon */}
            <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-100 dark:bg-white/5">
              {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    {item.type === 'place' ? <MapPin size={24}/> : <Utensils size={24} />}
                  </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                   <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                     item.type === 'place' 
                       ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
                       : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
                   }`}>
                     {item.type}
                   </span>
                   <h3 className="font-serif font-medium text-lg text-ink-black dark:text-white leading-tight mt-1 truncate">
                    {item.name}
                  </h3>
                </div>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                  aria-label="Remove item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="mt-4 border-t border-gray-100 dark:border-white/5 pt-3">
            {editingId === item.id ? (
              <div className="space-y-2 animate-fade-in">
                <textarea
                  value={tempNote}
                  onChange={(e) => setTempNote(e.target.value)}
                  placeholder="Add details, reservation times, or thoughts..."
                  className="w-full text-sm p-3 rounded-lg bg-gray-50 dark:bg-white/5 text-ink-black dark:text-white border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-1 focus:ring-japan-red resize-none"
                  rows={3}
                  autoFocus
                />
                <div className="flex justify-end gap-2">
                  <button 
                    onClick={cancelEditing}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 bg-gray-100 dark:bg-white/10 rounded-md transition-colors"
                  >
                    <X size={12} /> Cancel
                  </button>
                  <button 
                    onClick={() => saveNote(item.id)}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-japan-red hover:bg-red-700 rounded-md transition-colors"
                  >
                    <Check size={12} /> Save Note
                  </button>
                </div>
              </div>
            ) : (
              <div 
                onClick={() => startEditing(item)}
                className="group/note cursor-pointer"
              >
                {item.notes ? (
                  <div className="relative">
                    <p className="text-sm text-gray-600 dark:text-gray-300 italic pl-3 border-l-2 border-sakura-pink dark:border-japan-red/50">
                      "{item.notes}"
                    </p>
                    <div className="absolute top-0 right-0 opacity-0 group-hover/note:opacity-100 transition-opacity">
                      <Edit2 size={12} className="text-gray-400" />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-gray-400 hover:text-japan-red transition-colors">
                    <Edit2 size={12} />
                    <span>Add a note...</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TripPlanner;
