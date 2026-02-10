import React, { useState } from 'react';
import { ArrowRightLeft, DollarSign, JapaneseYen } from 'lucide-react';

const CurrencyConverter: React.FC = () => {
  const [yen, setYen] = useState<number>(1000);
  const RATE = 0.0067; // Approx mock rate

  const handleYenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setYen(Number(e.target.value));
  };

  return (
    <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl p-6 shadow-sm">
      <h3 className="font-serif text-xl mb-4 text-ink-black dark:text-white flex items-center gap-2">
        <ArrowRightLeft size={18} className="text-japan-red" />
        Quick Converter
      </h3>
      
      <div className="space-y-4">
        <div className="relative">
          <label className="text-xs text-gray-500 dark:text-gray-400 absolute top-2 left-3">JPY (¥)</label>
          <input 
            type="number" 
            value={yen} 
            onChange={handleYenChange}
            className="w-full pt-6 pb-2 px-3 bg-gray-50 dark:bg-black/20 rounded-lg text-ink-black dark:text-white font-mono focus:outline-none focus:ring-1 focus:ring-japan-red"
          />
          <JapaneseYen size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <div className="flex justify-center text-gray-400">
          <ArrowRightLeft size={16} className="rotate-90" />
        </div>

        <div className="relative">
          <label className="text-xs text-gray-500 dark:text-gray-400 absolute top-2 left-3">USD ($)</label>
          <div className="w-full pt-6 pb-2 px-3 bg-gray-100 dark:bg-black/40 rounded-lg text-gray-500 dark:text-gray-300 font-mono">
            {(yen * RATE).toFixed(2)}
          </div>
           <DollarSign size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>
      <p className="text-[10px] text-gray-400 mt-4 text-center">
        *Approximate rate. Fees may apply.
      </p>
    </div>
  );
};

export default CurrencyConverter;
