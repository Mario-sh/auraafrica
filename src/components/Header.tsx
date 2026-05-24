import { useState } from 'react';
import { Menu, X, Instagram } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  setSelectedDivision: (div: string) => void;
}

export default function Header({ currentTab, setCurrentTab, setSelectedDivision }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'HOME', value: 'home' },
    { label: 'WOMEN', value: 'models', division: 'women' },
    { label: 'MEN', value: 'models', division: 'men' },
    { label: 'CURVE', value: 'models', division: 'curve' },
    { label: 'NEW GEN', value: 'models', division: 'new_generation' },
    { label: 'BECOME A MODEL', value: 'apply' },
    { label: 'OUR AGENCY', value: 'about' }
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    setCurrentTab(item.value);
    if (item.division) {
      setSelectedDivision(item.division);
    } else {
      setSelectedDivision('all');
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-studio-dark/95 backdrop-blur-md border-b border-white/10 py-5 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Editorial Brand identity */}
        <button 
          onClick={() => { setCurrentTab('home'); setSelectedDivision('all'); }}
          className="flex flex-col text-left group cursor-pointer"
        >
          <span className="text-2xl md:text-3xl font-black tracking-tighter text-white uppercase group-hover:text-neutral-300 transition-colors duration-300">
            AURA<span className="text-neutral-500 font-light">AFRICA</span>
          </span>
          <span className="font-mono text-[8px] md:text-[9px] tracking-[0.35em] text-neutral-400 mt-0.5 uppercase">
            Sleek Editorial agency
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = currentTab === item.value;
            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                className={`text-xs tracking-[0.2em] font-medium uppercase transition-colors hover:text-neutral-400 cursor-pointer ${
                  isActive ? 'text-white border-b border-white pb-1' : 'text-neutral-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Instagram/Social utility link */}
        <div className="hidden lg:flex items-center space-x-4">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer"
            className="text-gray-300 hover:text-white transition-colors duration-300"
            aria-label="Aura Models Instagram"
          >
            <Instagram size={18} />
          </a>
          <button 
            onClick={() => setCurrentTab('apply')}
            className="border border-white/20 hover:border-white hover:bg-white hover:text-black text-white text-[10px] tracking-[0.2em] px-4 py-2 transition-all duration-300 rounded-none font-mono font-bold cursor-pointer"
          >
            CASTING OPEN
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-300 hover:text-white transition-colors p-1"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-[72px] left-0 w-full bg-studio-dark/98 border-b border-white/10 py-8 px-8 flex flex-col space-y-6 animate-fadeIn z-40 shadow-2xl">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => {
              const isActive = currentTab === item.value;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className={`text-left text-sm tracking-[0.25em] font-medium py-2 border-b border-white/10 ${
                    isActive ? 'text-white' : 'text-neutral-400'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-4 flex items-center justify-between border-t border-white/10">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center text-xs tracking-wider text-gray-400 hover:text-white"
            >
              <Instagram size={16} className="mr-2" /> @auramodels_africa
            </a>
            <button 
              onClick={() => { setIsOpen(false); setCurrentTab('apply'); }}
              className="border border-white/20 text-white font-mono text-[9px] tracking-[0.2em] px-4 py-2 hover:bg-white hover:text-black transition-colors"
            >
              CASTING SUBMISSION
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
