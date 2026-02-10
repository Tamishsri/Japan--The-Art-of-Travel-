import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Heart, Sparkles } from 'lucide-react';

interface NavbarProps {
  toggleTripDrawer: () => void;
  savedCount: number;
  isNightMode: boolean;
  toggleNightMode: () => void;
  openAIStudio: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTripDrawer, savedCount, isNightMode, toggleNightMode, openAIStudio }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Regions', href: '#explore' },
    { name: 'Seasons', href: '#seasons' },
    { name: 'Cuisine', href: '#food' },
    { name: 'Etiquette', href: '#etiquette' },
    { name: 'Guide', href: '#transport' },
  ];

  const headerClass = isScrolled 
    ? 'bg-paper-white/90 dark:bg-night-bg/90 backdrop-blur-md shadow-sm py-3' 
    : 'bg-transparent py-6';

  const textClass = isScrolled 
    ? 'text-ink-black dark:text-white' 
    : 'text-ink-black md:text-white';
    
  const linkClass = isScrolled
    ? 'text-ink-black dark:text-white/80 hover:text-japan-red dark:hover:text-japan-red'
    : 'text-white hover:text-japan-red';

  return (
    <nav className={`fixed w-full z-40 transition-all duration-500 ${headerClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group z-50">
          <div className="w-4 h-4 rounded-full bg-japan-red transition-transform group-hover:scale-110 shadow-[0_0_10px_rgba(188,0,45,0.5)]" />
          <span className={`font-serif text-2xl tracking-widest font-semibold ${textClass}`}>
            JAPAN
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-colors ${linkClass}`}
            >
              {link.name}
            </a>
          ))}
          
          <div className="h-6 w-px bg-current opacity-20 mx-2"></div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
             {/* AI Studio Button */}
             <button 
              onClick={openAIStudio}
              className={`p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10 group ${textClass}`}
              aria-label="Open AI Studio"
              title="Creative AI Studio"
            >
              <Sparkles size={20} className="group-hover:text-japan-red transition-colors" />
            </button>

            <button 
              onClick={toggleNightMode}
              className={`p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${textClass}`}
              aria-label="Toggle Night Mode"
            >
              {isNightMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              onClick={toggleTripDrawer}
              className={`relative p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${textClass}`}
              aria-label="Open Trip Planner"
            >
              <Heart size={20} className={savedCount > 0 ? "fill-japan-red text-japan-red" : ""} />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-japan-red text-[10px] text-white">
                  {savedCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={toggleTripDrawer}
              className={`px-6 py-2 rounded-full text-sm tracking-wide transition-all font-medium ${
                isScrolled 
                  ? 'bg-japan-red text-white hover:bg-red-800' 
                  : 'bg-white text-ink-black hover:bg-gray-100'
              }`}
            >
              Plan Journey
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden z-50">
           <button 
              onClick={openAIStudio}
              className={`relative p-2 ${textClass}`}
            >
              <Sparkles size={24} />
            </button>

           <button 
              onClick={toggleTripDrawer}
              className={`relative p-2 ${textClass}`}
            >
              <Heart size={24} className={savedCount > 0 ? "fill-japan-red text-japan-red" : ""} />
               {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-japan-red text-[10px] text-white">
                  {savedCount}
                </span>
              )}
            </button>
            
          <button 
            className={textClass}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} className={textClass} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-paper-white dark:bg-night-bg z-40 transition-transform duration-500 ease-in-out md:hidden flex flex-col justify-center items-center gap-8 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-ink-black dark:text-white text-2xl font-serif tracking-widest hover:text-japan-red transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="w-16 h-px bg-gray-300 dark:bg-gray-700 my-4"></div>
           
           <button 
              onClick={() => {
                openAIStudio();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 text-ink-black dark:text-white text-lg"
            >
              <Sparkles size={24} />
              <span>AI Studio</span>
            </button>

           <button 
              onClick={() => {
                toggleNightMode();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 text-ink-black dark:text-white text-lg"
            >
              {isNightMode ? <Sun size={24} /> : <Moon size={24} />}
              <span>{isNightMode ? 'Light Mode' : 'Night Mode'}</span>
            </button>
             <button 
              onClick={() => {
                toggleTripDrawer();
                setIsMobileMenuOpen(false);
              }}
              className="px-8 py-3 bg-japan-red text-white rounded-full text-lg tracking-wide shadow-lg"
            >
              Plan Journey
            </button>
      </div>
    </nav>
  );
};

export default Navbar;
