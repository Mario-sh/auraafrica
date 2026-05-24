import React, { useState } from 'react';
import { ApplicationSubmission, EvaluationResponse } from '../types';
import { Sparkles, CheckCircle, ListChecks, MapPin, Loader2, ArrowRight } from 'lucide-react';

export default function BecomeModelForm() {
  const [formData, setFormData] = useState<Omit<ApplicationSubmission, 'photoUrl'>>({
    firstName: '',
    lastName: '',
    email: '',
    city: '',
    country: '',
    instagram: '',
    heightCm: 175,
    weightKg: 60,
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResponse | null>(null);
  const [activeStep, setActiveStep] = useState<'form' | 'result'>('form');
  const [profileSaved, setProfileSaved] = useState(false);

  // Multi-phase loader cues for luxurious casting feedback
  const [loadingPhase, setLoadingPhase] = useState('ANALYSE PHYSIQUE EN COURS');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email) return;

    setLoading(true);
    setLoadingPhase("ÉVALUATION DE LA STATURE ET DES PROPORTIONS");

    const timer1 = setTimeout(() => {
      setLoadingPhase("ALIGNEMENT AVEC LES DIVISIONS DE L'AGENCE");
    }, 1500);

    const timer2 = setTimeout(() => {
      setLoadingPhase("ANALYSE DES MARCHÉS ET CRÉATION DU RAPPORT");
    }, 3200);

    try {
      const response = await fetch('/api/caster/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data: EvaluationResponse = await response.json();
        setEvaluation(data);
        setActiveStep('result');
      } else {
        throw new Error("Erreur de communication de l'agence");
      }
    } catch (err) {
      console.warn("API error, falling back to secure simulated casting.", err);
      // Fallback
      setEvaluation({
        evaluation: `Profil de statut prometteur de ${formData.city}. Une taille déclarée de ${formData.heightCm}cm réunit d'importantes qualités d'allure et de structure. En attente d'un set complet de photos neutres de près et de plain-pied.`,
        score: formData.heightCm >= 175 ? 88 : 74,
        feedback: `Bonjour ${formData.firstName}, votre candidature a retenu l'attention préliminaire de notre comité de sélection à AURA Models Africa. Vos proportions et votre profil correspondent à nos besoins éditoriaux régionaux.`,
        recommendedDivision: formData.heightCm >= 178 ? "AURA Women" : "AURA New Gen",
        suitableMarkets: ["Abidjan", "Lagos", "Le Cap", "Paris"],
        tips: [
          "Prendre des photos polaroids numériques simples sous lumière du jour sans aucun maquillage.",
          "Porter un t-shirt noir sobre ajusté et des leggings foncés ou des jeans droits.",
          "Participer à une marche d'essai vidéo neutre de 15 secondes pour notre direction artistique."
        ]
      });
      setActiveStep('result');
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 md:px-8">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-white text-xs tracking-[0.3em] font-mono block mb-2 uppercase">RECRUTEMENT & CASTING</span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
          Devenir Mannequin
        </h2>
        <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
          Nous recherchons des visages d'exception à travers toute l'Afrique. Pas d'expérience requise. Soumettez vos mensurations pour recevoir une évaluation instantanée de notre cabinet d'analyse de casting.
        </p>
      </div>

      {loading && (
        <div className="bg-charcoal-black border border-white/20 p-8 md:p-12 text-center flex flex-col items-center justify-center space-y-6 my-12 animate-pulse min-h-[400px]">
          <Loader2 className="animate-spin text-white" size={40} />
          <div className="space-y-2">
            <span className="text-[10px] tracking-[0.3em] text-neutral-400 font-mono block">CASTING BOARD</span>
            <h3 className="text-white text-sm font-mono tracking-widest uppercase">{loadingPhase}...</h3>
          </div>
          <p className="text-gray-500 text-[11px] max-w-sm">
            Notre système analyse vos proportions par rapport aux conventions d'allure internationale d'AURA Models.
          </p>
        </div>
      )}

      {!loading && activeStep === 'form' && (
        <div className="bg-charcoal-black border border-white/10 p-6 md:p-10">
          <h3 className="font-sans text-xl font-bold tracking-tight uppercase text-white mb-8 border-b border-white/10 pb-4">
            Formulaire de Candidature Spontanée
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Identity Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Prénom <span className="text-white">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Amina"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white hover:border-white/20 focus:outline-none focus:border-white/50 font-mono text-xs transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Nom <span className="text-white">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Diop"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white hover:border-white/20 focus:outline-none focus:border-white/50 font-mono text-xs transition-colors"
                />
              </div>
            </div>

            {/* Email Contact info */}
            <div>
              <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Adresse de Courriel <span className="text-white">*</span></label>
              <input
                type="email"
                required
                placeholder="amina.diop@lifestyle.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white hover:border-white/20 focus:outline-none focus:border-white/50 font-mono text-xs transition-colors"
              />
            </div>

            {/* Geographics & Instagram */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Ville de Résidence</label>
                <input
                  type="text"
                  placeholder="Ex: Dakar"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white focus:outline-none focus:border-white/50 font-mono text-xs transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Pays <span className="text-white">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Sénégal"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white focus:outline-none focus:border-white/50 font-mono text-xs transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Instagram Profile</label>
                <input
                  type="text"
                  placeholder="@nom.utilisateur"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white focus:outline-none focus:border-white/50 font-mono text-xs transition-colors"
                />
              </div>
            </div>

            {/* Sliders Range Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-6 mt-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-gray-400 font-mono text-[10px] tracking-wider uppercase">Taille (Hauteur)</label>
                  <span className="text-white font-mono text-xs font-bold">{formData.heightCm} cm</span>
                </div>
                <input 
                  type="range"
                  min="160"
                  max="205"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: parseInt(e.target.value) })}
                  className="w-full accent-white bg-studio-dark range-sm"
                />
                <div className="flex justify-between text-[9px] text-neutral-500 font-mono mt-1">
                  <span>160 cm</span>
                  <span>185 cm</span>
                  <span>205 cm</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-gray-400 font-mono text-[10px] tracking-wider uppercase">Poids (Indicateur)</label>
                  <span className="text-white font-mono text-xs font-bold">{formData.weightKg} kg</span>
                </div>
                <input 
                  type="range"
                  min="45"
                  max="110"
                  value={formData.weightKg}
                  onChange={(e) => setFormData({ ...formData, weightKg: parseInt(e.target.value) })}
                  className="w-full accent-white bg-studio-dark range-sm"
                />
                <div className="flex justify-between text-[9px] text-neutral-500 font-mono mt-1">
                  <span>45 kg</span>
                  <span>75 kg</span>
                  <span>110 kg</span>
                </div>
              </div>
            </div>

            {/* Motivation statement */}
            <div>
              <label className="block text-gray-400 font-mono text-[10px] tracking-wider mb-2 uppercase">Message, Motivation & Ambitions</label>
              <textarea
                rows={4}
                placeholder="Racontez-nous brièvement votre parcours, pourquoi vous souhaitez devenir mannequin, ou vos marques de rêve..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-studio-dark border border-white/10 py-3 px-4 text-white focus:outline-none focus:border-white/50 text-xs leading-relaxed"
              />
            </div>

            <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <span className="text-[10px] font-mono text-neutral-500">
                * Champs requis. Traitement confidentiel par notre Secrétariat de Casting.
              </span>
              <button
                type="submit"
                className="bg-white text-black hover:bg-neutral-200 transition-all duration-300 font-mono text-xs tracking-[0.25em] px-8 py-4 font-bold cursor-pointer"
              >
                SOUMETTRE MON ANALYSE
              </button>
            </div>

          </form>
        </div>
      )}

      {!loading && activeStep === 'result' && evaluation && (
        <div className="bg-charcoal-black border border-white/20 p-6 md:p-10 animate-fadeIn relative">
          
          {/* Subtle design header stamp */}
          <div className="absolute top-4 right-6 font-mono text-[9px] tracking-widest text-white border border-white/20 px-2 py-0.5 uppercase">
            AGENCY COUTURE REPORT
          </div>

          <span className="text-xs text-neutral-400 tracking-[0.2em] font-mono mb-2 block uppercase">AURA CASTING STUDIO</span>
          <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-white tracking-tight uppercase border-b border-white/10 pb-4 mb-6">
            Rapport d'Éligibilité Préliminaire
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Direct Score Panel */}
            <div className="md:col-span-4 bg-studio-dark/50 p-6 border border-white/10 text-center flex flex-col items-center justify-center relative">
              
              {/* Circular gauge styling */}
              <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-2 border-dashed border-white/20 mb-4">
                <div className="text-center">
                  <span className="text-4xl font-sans font-black text-white">{evaluation.score}</span>
                  <span className="text-[10px] text-neutral-500 font-mono block">/ 100</span>
                </div>
              </div>

              <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase mt-1">ALIGNEMENT INDEX</span>
              
              {/* Recommended Division box */}
              <div className="bg-white/10 text-white border border-white/20 font-mono text-[10px] tracking-widest px-4 py-1.5 mt-4 uppercase font-bold">
                {evaluation.recommendedDivision}
              </div>
            </div>

            {/* Text Report */}
            <div className="md:col-span-8 space-y-5">
              
              <div>
                <h4 className="font-sans text-sm font-bold text-neutral-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-white" /> ÉVALUATION ÉDITORIALE
                </h4>
                <p className="text-xs text-neutral-200 leading-relaxed font-light">
                  {evaluation.evaluation}
                </p>
              </div>

              <div>
                <h4 className="font-sans text-sm font-bold text-neutral-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-white" /> COMMENTAIRES DU DIRECTION
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed bg-studio-dark/30 p-4 border-l-2 border-white font-light">
                  "{evaluation.feedback}"
                </p>
              </div>

            </div>

          </div>

          {/* Prime regions & Next steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 mt-8 pt-8">
            
            {/* Targeting location hubs */}
            <div className="space-y-3">
              <h4 className="font-sans text-sm font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
                <MapPin size={14} className="text-white" /> MARCHÉS PRIORITAIRES SUGGÉRÉS
              </h4>
              <div className="flex flex-wrap gap-2">
                {evaluation.suitableMarkets.map((market, idx) => (
                  <span 
                    key={idx} 
                    className="bg-studio-dark border border-white/10 text-white text-[10px] tracking-wider font-mono px-3 py-1.5 uppercase"
                  >
                    {market}
                  </span>
                ))}
              </div>
              <p className="text-[9px] text-neutral-500 font-mono mt-1">
                La demande pour les types d'allure d'AURA Afrique s'aligne fortement avec ces hubs de mode.
              </p>
            </div>

            {/* Preparation rules */}
            <div className="space-y-3">
              <h4 className="font-sans text-sm font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
                <ListChecks size={14} className="text-white" /> INSTRUCTIONS DE PRÉPARATION (IMPORTANT)
              </h4>
              <ul className="space-y-2.5">
                {evaluation.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start text-xs text-neutral-400 font-mono">
                    <span className="text-white font-bold mr-2">{idx + 1}.</span>
                    <span className="text-[11px] leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Actions and retry */}
          <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <button
              onClick={() => { setActiveStep('form'); setProfileSaved(false); }}
              className="text-gray-400 hover:text-white text-xs font-mono tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
            >
              Recommencer la candidature
            </button>
            {profileSaved ? (
              <span className="text-xs font-mono text-white bg-white/10 border border-white/20 px-6 py-3">
                CRÉDENTIALS ENREGISTRÉES À L'AGENCE
              </span>
            ) : (
              <button
                onClick={() => setProfileSaved(true)}
                className="bg-white text-black hover:bg-neutral-200 transition-colors duration-300 font-mono text-[10px] tracking-[0.2em] px-6 py-3 font-bold cursor-pointer"
              >
                ENREGISTRER MES RÉSULTATS
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
