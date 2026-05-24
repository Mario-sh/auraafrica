import React, { useState } from 'react';
import { Model } from '../types';
import { X, ArrowRight, CheckCircle, Share2, Instagram, Mail } from 'lucide-react';

interface ModelDetailModalProps {
  model: Model;
  onClose: () => void;
}

export default function ModelDetailModal({ model, onClose }: ModelDetailModalProps) {
  const [activePhoto, setActivePhoto] = useState(model.primaryImage);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isBookerOpen, setIsBookerOpen] = useState(false);
  const [portfolioCopied, setPortfolioCopied] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setIsSubmitted(true);
    setTimeout(() => {
      // Clear after success
      setInquiryName('');
      setInquiryEmail('');
      setInquiryNotes('');
    }, 5000);
  };

  const sharePortfolio = () => {
    navigator.clipboard.writeText(window.location.href);
    setPortfolioCopied(true);
    setTimeout(() => setPortfolioCopied(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-studio-dark/95 backdrop-blur-xl flex items-center justify-center p-4 py-8">
      
      {/* Container Card */}
      <div className="relative w-full max-w-5xl bg-charcoal-black border border-white/10 shadow-2xl overflow-hidden animate-fadeIn my-auto">
        
        {/* Subtle decorative background label */}
        <div className="absolute top-2 right-16 opacity-5 select-none pointer-events-none text-[6rem] font-serif font-black pr-10">
          AURA
        </div>

        {/* Dynamic header panel inside modal */}
        <div className="sticky top-0 z-10 bg-charcoal-black/95 backdrop-blur px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="font-mono text-[10px] tracking-[0.3em] text-white uppercase font-bold">MODEL DOSSIER</span>
            <span className="text-neutral-700">/</span>
            <span className="font-mono text-[9px] tracking-wider text-neutral-400 font-bold uppercase">{model.division}</span>
          </div>

          <div className="flex items-center space-x-3">
            {portfolioCopied ? (
              <span className="font-mono text-[9px] text-white bg-white/10 border border-white/20 px-2 py-1">Lien Copié!</span>
            ) : null}
            <button 
              onClick={sharePortfolio}
              className="text-gray-400 hover:text-white transition-colors p-2"
              title="Partager le portfolio"
            >
              <Share2 size={16} />
            </button>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-2 border border-white/10 hover:border-white/20 bg-studio-dark"
              aria-label="Close dossier"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto max-h-[80vh]">
          
          {/* COLUMN 1: Visual Gallery (Lg: 7 cols) */}
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col space-y-4 border-r border-white/10">
            
            {/* Active Display Photo */}
            <div className="aspect-[3/4] overflow-hidden bg-studio-dark border border-white/10 relative group">
              <img
                src={activePhoto}
                alt={`${model.name} Portfolio`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-102"
              />
            </div>

            {/* Thumbnail carousel */}
            <div className="grid grid-cols-4 gap-2">
              {model.portfolioImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhoto(imgUrl)}
                  className={`aspect-[3/4] overflow-hidden border transition-all duration-300 ${
                    activePhoto === imgUrl 
                      ? 'border-white bg-white/5' 
                      : 'border-white/10 opacity-55 hover:opacity-100 hover:border-white/30'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${model.name} thumbnail ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* COLUMN 2: Specifications, Biography, Booking (Lg: 5 cols) */}
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-8">
            
            {/* Header Identity */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white uppercase font-bold tracking-[0.2em] font-mono">
                  {model.city.toUpperCase()} / {model.country.toUpperCase()}
                </span>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gray-400 hover:text-white duration-300 flex items-center gap-1 text-[11px]"
                >
                  <Instagram size={12} /> {model.instagram}
                </a>
              </div>
              <h1 className="font-sans text-3xl md:text-4xl tracking-tight font-extrabold text-white mt-1 uppercase">
                {model.name}
              </h1>
              
              {/* Stats Grid Matrix */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-y border-white/10 my-6 py-6 font-mono text-xs">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-500">HEIGHT</span>
                  <span className="text-white font-medium">{model.height}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-500">HAIR</span>
                  <span className="text-white font-medium">{model.hair}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-500 font-mono font-medium">BUST</span>
                  <span className="text-white font-medium">{model.bust}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-500">EYES</span>
                  <span className="text-white font-medium">{model.eyes}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-500 font-medium">WAIST</span>
                  <span className="text-white font-medium">{model.waist}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-500 font-medium">SHOES</span>
                  <span className="text-white font-medium">{model.shoes}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2 col-span-2">
                  <span className="text-neutral-500 font-medium">HIPS</span>
                  <span className="text-white font-medium">{model.hips}</span>
                </div>
              </div>

              {/* Text Biography */}
              <div className="space-y-3">
                <span className="text-[10px] tracking-[0.2em] font-mono text-neutral-500 font-bold block">BIOGRAPHY</span>
                <p className="text-gray-300 text-xs md:text-sm leading-relaxed font-light">
                  {model.bio}
                </p>
              </div>
            </div>

            {/* Quick booking section panel */}
            <div className="border-t border-white/10 pt-6">
              {!isBookerOpen ? (
                <div className="flex flex-col space-y-3">
                  <button
                    onClick={() => setIsBookerOpen(true)}
                    className="w-full bg-white text-black hover:bg-neutral-200 text-xs tracking-[0.25em] py-3.5 transition-colors duration-300 font-mono flex items-center justify-center gap-2 cursor-pointer font-bold"
                  >
                    <Mail size={14} /> RÉSERVER CE TALENT
                  </button>
                  {pdfDownloaded ? (
                    <span className="w-full text-center text-xs font-mono text-white bg-white/10 border border-white/20 py-3 uppercase">
                      Comp Card PDF Généré avec succès !
                    </span>
                  ) : (
                    <button
                      onClick={() => {
                        setPdfDownloaded(true);
                        setTimeout(() => setPdfDownloaded(false), 5000);
                      }}
                      className="w-full border border-white/10 text-white hover:border-white/30 hover:bg-white/5 text-xs tracking-[0.25em] py-3 transition-all duration-300 font-mono cursor-pointer font-bold"
                    >
                      TÉLÉCHARGER LE COMP CARD (PDF)
                    </button>
                  )}
                </div>
              ) : (
                <div className="bg-studio-dark p-5 border border-white/10 scale-up">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono tracking-wider text-white font-bold">REQUÊTE DE RÉSERVATION</span>
                    <button 
                      onClick={() => { setIsBookerOpen(false); setIsSubmitted(false); }}
                      className="text-gray-400 hover:text-white text-xs font-mono"
                    >
                      Annuler
                    </button>
                  </div>

                  {isSubmitted ? (
                    <div className="py-4 text-center space-y-2">
                      <CheckCircle className="text-white mx-auto" size={32} />
                      <p className="text-xs text-white font-mono tracking-wide uppercase font-bold">Inquiry Sent Successfully!</p>
                      <p className="text-[10px] text-gray-400">Our international booking desk will follow up in 24 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-3 text-xs">
                      <div>
                        <label className="block text-gray-400 mb-1 font-mono text-[9px] tracking-wider">MARQUE / DIRECTEUR</label>
                        <input
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Ex: Chanel Africa / Vogue"
                          className="w-full bg-charcoal-black border border-white/10 py-2 px-3 text-white focus:outline-none focus:border-white text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 mb-1 font-mono text-[9px] tracking-wider">ADRESSE EMAIL</label>
                        <input
                          type="email"
                          required
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="client@luxurybrand.com"
                          className="w-full bg-charcoal-black border border-white/10 py-2 px-3 text-white focus:outline-none focus:border-white text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 mb-1 font-mono text-[9px] tracking-wider">NOTES / DÉTAILS DE LA CAMPAGNE</label>
                        <textarea
                          rows={2}
                          value={inquiryNotes}
                          onChange={(e) => setInquiryNotes(e.target.value)}
                          placeholder="Dates, budget, et concepts de tournage..."
                          className="w-full bg-charcoal-black border border-white/10 py-2 px-3 text-white focus:outline-none focus:border-white text-xs leading-relaxed"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-white text-black hover:bg-neutral-200 text-[10px] tracking-[0.2em] font-mono py-2 mt-2 transition-all font-bold cursor-pointer"
                      >
                        SOUMETTRE DES ACCORDS
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
