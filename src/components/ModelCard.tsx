import React from 'react';
import { Model } from '../types';
import { MapPin, ArrowRight } from 'lucide-react';

interface ModelCardProps {
  model: Model;
  onClick: () => void;
  key?: React.Key;
}

export default function ModelCard({ model, onClick }: ModelCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group relative cursor-pointer bg-charcoal-black overflow-hidden border border-white/10 transition-all duration-500 hover:border-white/40 flex flex-col h-full"
    >
      {/* Portfolio Portrait Showcase with Hover Zoom and Color Toggle */}
      <div className="relative aspect-[3/4] overflow-hidden bg-studio-dark">
        {/* Subtle division tag */}
        <div className="absolute top-3 left-3 z-10 bg-studio-dark/85 backdrop-blur-sm border border-white/10 px-2 py-0.5 text-[8px] tracking-[0.2em] font-mono text-gray-300 uppercase">
          {model.division === 'new_generation' ? 'New Gen' : model.division}
        </div>

        <img
          src={model.primaryImage}
          alt={model.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top filter grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        
        {/* Minimal gradient cover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
          <span className="text-[10px] tracking-[0.25em] font-mono text-white flex items-center gap-1">
            VIEW DOSSIER <ArrowRight size={10} className="translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300" />
          </span>
        </div>
      </div>

      {/* Editorial Card Footing */}
      <div className="p-4 flex flex-col justify-between flex-grow border-t border-white/10 bg-studio-dark">
        <div>
          <h3 className="font-sans text-lg font-bold tracking-tight text-white group-hover:text-neutral-300 transition-colors duration-300">
            {model.name}
          </h3>
          
          <div className="flex items-center gap-1.2 mt-1 text-gray-400">
            <MapPin size={10} className="text-gray-500" />
            <span className="text-[10px] tracking-wider uppercase font-medium">
              {model.city}, {model.country}
            </span>
          </div>
        </div>

        {/* Technical Sizes Bar */}
        <div className="border-t border-white/10 mt-3 pt-3 flex items-center justify-between text-[9px] font-mono text-gray-400">
          <div>
            <span className="text-neutral-500 mr-1">HT</span> 
            <span className="text-white font-medium">{model.height.split('/')[0].trim()}</span>
          </div>
          <div>
            <span className="text-neutral-500 mr-1">BST</span> 
            <span className="text-white font-medium">{model.bust.split('/')[0].trim()}</span>
          </div>
          <div>
            <span className="text-neutral-500 mr-1">WAIST</span> 
            <span className="text-white font-medium">{model.waist.split('/')[0].trim()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
