import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ModelCard from './components/ModelCard';
import ModelDetailModal from './components/ModelDetailModal';
import BecomeModelForm from './components/BecomeModelForm';
import AboutAgency from './components/AboutAgency';
import { MODELS_DATA, STORIES_DATA, HERO_BANNER_IMG } from './data';
import { Model, DivisionType } from './types';
import { Search, MapPin, Sparkles, Send, SlidersHorizontal, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Newsletter mock handler
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Filters roster models list
  const filteredModels = useMemo(() => {
    return MODELS_DATA.filter((model) => {
      const matchesDivision = selectedDivision === 'all' || model.division === selectedDivision;
      const matchesSearch = model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            model.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            model.country.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDivision && matchesSearch;
    });
  }, [selectedDivision, searchQuery]);

  // Model detail object
  const activeModelDetails = useMemo(() => {
    return MODELS_DATA.find((m) => m.id === selectedModelId) || null;
  }, [selectedModelId]);

  // Featured front-page models list
  const featuredModels = useMemo(() => {
    return MODELS_DATA.filter(m => m.featured);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSubscribed(false), 8000);
  };

  return (
    <div className="min-h-screen bg-studio-dark text-gray-100 flex flex-col justify-between selection:bg-white selection:text-black font-sans">
      
      {/* Editorial Navigation */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        setSelectedDivision={setSelectedDivision} 
      />

      {/* Primary views */}
      <main className="flex-grow">
        
        {/* VIEW 1: HOME */}
        {currentTab === 'home' && (
          <div className="space-y-20 animate-fadeIn">
            
            {/* Massive Luxury Editorial Hero (inspired by prime web grids) */}
            <section className="relative min-h-[82vh] flex items-center justify-center bg-black overflow-hidden border-b border-white/5 py-12">
              
              {/* High-Contrast Backdrop generated photo */}
              <div className="absolute inset-0 z-0">
                <img
                  src={HERO_BANNER_IMG}
                  alt="AURA Models Africa banner"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-35 filter grayscale scale-102"
                />
                {/* Custom vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-studio-dark via-studio-dark/20 to-studio-dark/45" />
              </div>

              {/* Central Premium Identity Content */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center space-y-8">
                
                <span className="text-xs tracking-[0.45em] font-mono text-white font-bold uppercase block mt-4 animate-slideDown">
                  SÉLECTION DE PRESTIGE & PRODUCTION ÉDITORIALE
                </span>
                
                <h1 className="font-sans text-5xl md:text-8xl tracking-tight leading-none text-white font-extrabold max-w-5xl mx-auto uppercase">
                  L'allure Unique. <br className="hidden md:block" />
                  <span className="font-sans font-light italic text-neutral-400">L'aura</span> Africaine.
                </h1>

                <p className="text-gray-300 text-xs md:text-sm tracking-wide max-w-xl mx-auto leading-relaxed font-light">
                  Découvrez la beauté d'exception et les nouveaux visages qui redéfinissent la haute couture mondiale. Basés à Dakar, Lagos, Johannesburg et Casablanca.
                </p>

                {/* Direct CTA controls */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => { setCurrentTab('models'); setSelectedDivision('all'); }}
                    className="w-full sm:w-auto bg-white text-black hover:bg-neutral-200 transition-colors duration-300 text-xs tracking-[0.25em] font-mono font-bold px-8 py-4 uppercase cursor-pointer"
                  >
                    EXPLORER LE ROSTER
                  </button>
                  <button 
                    onClick={() => setCurrentTab('apply')}
                    className="w-full sm:w-auto border border-white/20 text-white bg-white/5 hover:border-white/40 hover:bg-white/10 transition-all text-xs tracking-[0.25em] font-mono px-8 py-4 uppercase cursor-pointer"
                  >
                    CANDIDATER (AI EVALUATOR)
                  </button>
                </div>

              </div>

              {/* Tiny bottom stat items bar */}
              <div className="absolute bottom-6 left-6 right-6 hidden xl:flex items-center justify-between pointer-events-none text-[10px] tracking-[0.2em] font-mono text-gray-500 max-w-7xl mx-auto w-full px-6">
                <span>ESTAB. 2026 // DAKAR // LAGOS // JOBURG</span>
                <span>GLOBAL EDITORIAL REVOLUTION</span>
              </div>

            </section>

            {/* SHOWCASE SECTION: Prime editorial featured roster models */}
            <section className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-neutral-400 text-[10px] tracking-[0.3em] font-mono block uppercase mb-1">PROFILES EN EXCLUSIVITÉ</span>
                  <h2 className="font-sans text-3xl md:text-4xl text-white font-extrabold tracking-tight uppercase">
                    Visages à la Une
                  </h2>
                </div>
                <button
                  onClick={() => { setCurrentTab('models'); setSelectedDivision('all'); }}
                  className="text-xs font-mono tracking-widest text-white hover:text-neutral-400 flex items-center gap-1.5 transition-colors duration-300 uppercase font-bold"
                >
                  VOIR LES DIVISIONS COMPLÈTES <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredModels.map((model) => (
                  <ModelCard 
                    key={model.id} 
                    model={model} 
                    onClick={() => setSelectedModelId(model.id)} 
                  />
                ))}
              </div>
            </section>

            {/* MIDBANNER ADVISOR PROMO: AI powered evaluation casting call */}
            <section className="bg-charcoal-black border-y border-white/10 py-16 md:py-24">
              <div className="max-w-5xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 font-mono text-[9px] tracking-widest px-3 py-1">
                    <Sparkles size={11} /> NOUVEAUTÉ DESIGN : INTELLIGENCE ARTIFICIELLE
                  </div>
                  <h3 className="font-sans text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
                    L'Évaluateur de Casting Virtuel d'AURA Afrique
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                    Vous souhaitez savoir si vous possédez les mensurations pour nos divisions? Soumettez votre taille et vos coordonnées régionales. Notre Casting Caster assisté par IA évalue vos metrics avec les modèles éditoriaux de Ford et produit un dossier de recommandations immédiatement!
                  </p>
                </div>

                <div className="md:col-span-5 text-left md:text-right">
                  <button
                    onClick={() => setCurrentTab('apply')}
                    className="w-full md:w-auto bg-white text-black hover:bg-neutral-200 text-xs tracking-[0.25em] font-mono font-bold px-8 py-4.5 transition-colors cursor-pointer"
                  >
                    RECEVOIR MON ANALYSE <span className="ml-2">→</span>
                  </button>
                </div>

              </div>
            </section>

            {/* BRAND STORIES SECTION: Editorial Campaigns */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 pb-12">
              <div className="mb-10 text-center">
                <span className="text-neutral-400 text-[10px] tracking-[0.3em] font-mono block mb-1 uppercase">HISTOIRES & CAMPAGNES</span>
                <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase">
                  Récents Récits de Mode
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {STORIES_DATA.map((story) => (
                  <div 
                    key={story.id} 
                    className="group bg-charcoal-black border border-white/10 overflow-hidden transition-all duration-300 hover:border-white/20"
                  >
                    <div className="aspect-[3/2] overflow-hidden bg-studio-dark relative">
                      <img
                        src={story.image}
                        alt={`${story.title} campaign`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                        <span>{story.category}</span>
                        <span>{story.date}</span>
                      </div>
                      <h4 className="font-sans text-lg font-bold text-white group-hover:text-neutral-400 transition-colors duration-300 uppercase">
                        {story.title}
                      </h4>
                      <div className="text-[11px] text-gray-400 font-mono">
                        Talent vedette : {story.model}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: ROSTER MODELS DIRECTORY */}
        {currentTab === 'models' && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-10 animate-fadeIn">
            
            {/* Page header and quick sub navigation */}
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
              <div>
                <span className="text-white text-xs tracking-[0.3em] font-mono block uppercase mb-2 font-bold">AURA ROSTER DIRECTORY</span>
                <h1 className="font-sans text-3xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
                  Nos Mannequins
                </h1>
              </div>

              {/* Sub Division state filters */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'TOUS', value: 'all' },
                  { label: 'WOMEN', value: 'women' },
                  { label: 'MEN', value: 'men' },
                  { label: 'CURVE', value: 'curve' },
                  { label: 'NEW GEN', value: 'new_generation' }
                ].map((div) => (
                  <button
                    key={div.value}
                    onClick={() => setSelectedDivision(div.value)}
                    className={`text-[10px] tracking-widest px-4 py-2 font-mono transition-all duration-300 uppercase ${
                      selectedDivision === div.value 
                        ? 'bg-white text-charcoal-black font-black' 
                        : 'bg-charcoal-black text-gray-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {div.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter and search control bar */}
            <div className="bg-charcoal-black border border-white/10 p-4 flex flex-col md:flex-row items-center gap-4 justify-between font-mono text-xs text-gray-400">
              
              <div className="flex items-center gap-2.5 w-full md:max-w-md bg-studio-dark/50 px-4 py-2 border border-white/10 focus-within:border-white/50 transition-colors">
                <Search size={14} className="text-gray-500" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, ville de pays..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-white w-full focus:outline-none text-xs"
                />
              </div>

              <div className="flex items-center gap-4 text-[10px] w-full md:w-auto md:justify-end">
                <span className="flex items-center gap-1.5 uppercase font-bold text-gray-500">
                  <SlidersHorizontal size={12} /> SÉLECTION FILTRÉE :
                </span>
                <span className="text-white bg-studio-dark border border-white/10 px-3 py-1 text-xs">
                  {filteredModels.length} {filteredModels.length > 1 ? 'PROFILES TROUVÉS' : 'PROFILE TROUVÉ'}
                </span>
              </div>
            </div>

            {/* Models roster dynamic grid */}
            {filteredModels.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredModels.map((model) => (
                  <ModelCard 
                    key={model.id} 
                    model={model} 
                    onClick={() => setSelectedModelId(model.id)} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-charcoal-black border border-dashed border-white/10 space-y-4">
                <p className="font-sans text-lg text-gray-400 font-light">Aucun profile ne correspond aux critères de sélection.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedDivision('all'); }}
                  className="text-xs text-white font-mono tracking-wider hover:underline"
                >
                  Réinitialiser les filtres de recherche
                </button>
              </div>
            )}

          </div>
        )}

        {/* VIEW 3: BECOME A MODEL online submissions (Gemini integrated) */}
        {currentTab === 'apply' && (
          <div className="py-6 scroll-smooth animate-fadeIn">
            <BecomeModelForm />
          </div>
        )}

        {/* VIEW 4: OUR DETAILED AGENCY ABOUT */}
        {currentTab === 'about' && (
          <div className="py-6 animate-fadeIn">
            <AboutAgency />
          </div>
        )}

      </main>

      {/* Editorial High-Fashion Directory FOOTER */}
      <footer className="bg-charcoal-black border-t border-white/10 pt-16 pb-12 mt-20 text-gray-400">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Main agency branding signature */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-sans text-3xl tracking-[0.3em] font-black text-white uppercase">
              AURA
            </h3>
            <span className="font-mono text-[9px] tracking-[0.35em] text-white block uppercase select-none mt-1 font-bold">
              Models Africa
            </span>
            <p className="text-xs text-gray-500 font-light leading-relaxed max-w-sm mt-4">
              La prestigieuse agence de mannequins d'Afrique. Notre direction éditoriale et placement global prépare la nouvelle génération d'excellence au sommet de la haute-couture.
            </p>
          </div>

          {/* Directory navigation maps */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-[9px] text-white tracking-widest uppercase font-bold">REPROT DIRECTAIRE</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => { setCurrentTab('models'); setSelectedDivision('women'); }} 
                  className="hover:text-white font-mono text-[11px] transition-colors"
                >
                  Modèles Féminins
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setCurrentTab('models'); setSelectedDivision('men'); }} 
                  className="hover:text-white font-mono text-[11px] transition-colors"
                >
                  Modèles Masculins
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setCurrentTab('models'); setSelectedDivision('curve'); }} 
                  className="hover:text-white font-mono text-[11px] transition-colors"
                >
                  Division Curviligne
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setCurrentTab('models'); setSelectedDivision('new_generation'); }} 
                  className="hover:text-white font-mono text-[11px] transition-colors"
                >
                  Nouvelle Génération
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription form */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[9px] text-white tracking-widest uppercase font-bold text-left">DIGITAL NEWSLETTER</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed font-mono">
              Soyez informé des nouvelles signatures de l'agence et des castings régionaux.
            </p>

            {newsletterSubscribed ? (
              <div className="bg-white/5 border border-white/25 p-3 rounded-none text-center">
                <span className="text-[10px] font-mono text-white tracking-wider font-bold">AURA Newsletter Subscribed Successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex border border-white/10 overflow-hidden bg-studio-dark font-mono text-xs">
                <input
                  type="email"
                  required
                  placeholder="newsletter@editorial.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-transparent px-3 py-2 text-white focus:outline-none placeholder-gray-600 text-[11px]"
                />
                <button 
                  type="submit"
                  className="bg-white text-black hover:bg-neutral-200 px-4 transition-colors cursor-pointer flex items-center justify-center font-bold"
                  aria-label="Subscribe"
                >
                  <Send size={12} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Global copyright guidelines and trademarks */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-gray-600">
          <span>© {new Date().getFullYear()} AURA Models Africa. Tous droits réservés. Inspired by Ford Models global directory.</span>
          <div className="flex space-x-4">
            <a href="#privacy" className="hover:text-gray-400">Politique de Confidentialité</a>
            <a href="#terms" className="hover:text-gray-400">Conditions Générales</a>
          </div>
        </div>
      </footer>

      {/* MODAL: Dossier Overlay Details */}
      {activeModelDetails && (
        <ModelDetailModal 
          model={activeModelDetails} 
          onClose={() => setSelectedModelId(null)} 
        />
      )}

    </div>
  );
}
