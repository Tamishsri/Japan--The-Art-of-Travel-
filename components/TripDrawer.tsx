import React from 'react';
import { X } from 'lucide-react';
import { SavedItem } from '../types';
import TripPlanner from './TripPlanner';

interface TripDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedItems: SavedItem[];
  removeItem: (id: string) => void;
  updateNote: (id: string, note: string) => void;
}

const TripDrawer: React.FC<TripDrawerProps> = ({ isOpen, onClose, savedItems, removeItem, updateNote }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-paper-white dark:bg-night-card shadow-2xl z-50 transform transition-transform duration-300 ease-out flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 border-b border-gray-200 dark:border-white/10 flex justify-between items-center bg-paper-white/50 dark:bg-night-card/50 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-serif text-ink-black dark:text-white">My Journey</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{savedItems.length} items planned</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors text-ink-black dark:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <TripPlanner 
            savedItems={savedItems} 
            removeItem={removeItem} 
            updateNote={updateNote} 
          />
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5">
          <button className="w-full py-3 bg-japan-red text-white font-medium rounded-full shadow-lg hover:bg-red-700 transition-transform active:scale-95 flex justify-center items-center gap-2">
            Proceed to Booking
          </button>
          <p className="text-[10px] text-center text-gray-400 mt-2">
            This creates a shareable summary of your trip.
          </p>
        </div>
      </div>
    </>
  );
};

export default TripDrawer;
