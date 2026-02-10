import React from 'react';
import { Train, Wifi, CreditCard, Ticket } from 'lucide-react';
import CurrencyConverter from './CurrencyConverter';

const TransportSection: React.FC = () => {
  return (
    <section id="transport" className="py-24 bg-paper-white dark:bg-night-bg transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
           <span className="text-japan-red uppercase tracking-widest text-sm font-semibold">Travel Essentials</span>
           <h2 className="font-serif text-4xl md:text-5xl mt-3 text-ink-black dark:text-white mb-6">Navigating Japan</h2>
           <p className="text-lg text-warm-gray mb-8 leading-relaxed">
             The Japanese transport system is the envy of the world. Precise, clean, and incredibly efficient. 
             Don't be intimidated—millions of travelers navigate it effortlessly every year.
           </p>

           <div className="space-y-6">
             <div className="flex gap-4">
               <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                 <Train />
               </div>
               <div>
                 <h3 className="font-serif text-xl font-medium mb-1 text-ink-black dark:text-white">The Shinkansen (Bullet Train)</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400">The fastest way to travel between major cities. Book a window seat on the right side from Tokyo to see Mt. Fuji.</p>
               </div>
             </div>

             <div className="flex gap-4">
               <div className="w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                 <Ticket />
               </div>
               <div>
                 <h3 className="font-serif text-xl font-medium mb-1 text-ink-black dark:text-white">IC Cards (Suica / Pasmo)</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400">Essential. These rechargeable cards work on almost all trains, buses, and even vending machines.</p>
               </div>
             </div>
             
             <div className="flex gap-4">
               <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                 <Wifi />
               </div>
               <div>
                 <h3 className="font-serif text-xl font-medium mb-1 text-ink-black dark:text-white">Connectivity</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400">Free WiFi is spotty. Rent a Pocket WiFi at the airport or buy an eSIM before you land.</p>
               </div>
             </div>

              <div className="flex gap-4">
               <div className="w-12 h-12 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-yellow-600 dark:text-yellow-400 shrink-0">
                 <CreditCard />
               </div>
               <div>
                 <h3 className="font-serif text-xl font-medium mb-1 text-ink-black dark:text-white">Cash is King</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400">While cards are growing, many authentic ramen shops and temples still only accept yen cash.</p>
               </div>
             </div>
           </div>
        </div>

        <div className="space-y-8">
          <div className="relative">
            <div className="absolute -inset-4 bg-japan-red/5 rounded-3xl transform rotate-3" />
            <img 
              src="https://images.unsplash.com/photo-1535242208474-9a2793260ca8?q=80&w=1964&auto=format&fit=crop" 
              alt="Japan Train Station"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 dark:bg-black/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20">
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-ink-black dark:text-white">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/> 
                Pro Tip: The JR Pass
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Prices increased recently. If you are just doing Tokyo → Kyoto → Osaka, buying individual tickets is now often cheaper than the pass. Use a calculator to check!
              </p>
            </div>
          </div>
          
          {/* Currency Converter Integrated Here */}
          <div className="max-w-md mx-auto">
             <CurrencyConverter />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default TransportSection;
