import { MapPin, Mail, Phone, Globe, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

export default function AboutAgency() {
  const offices = [
    {
      city: 'DAKAR',
      location: 'Route de la Pointe des Almadies, Dakar, Sénégal',
      phone: '+221 33 824 0909',
      email: 'dakar@auramodels.com',
      image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=800'
    },
    {
      city: 'LAGOS',
      location: 'Block 12, Admiratly Way, Lekki Phase 1, Lagos, Nigeria',
      phone: '+234 1 292 1000',
      email: 'lagos@auramodels.com',
      image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800'
    },
    {
      city: 'JOHANNESBURG',
      location: '145 West Street, Sandton, Johannesburg, South Africa',
      phone: '+27 11 884 1020',
      email: 'joburg@auramodels.com',
      image: 'https://images.unsplash.com/photo-1577976899807-6b03945a0b73?auto=format&fit=crop&q=80&w=800'
    },
    {
      city: 'CASABLANCA',
      location: 'Angle Boulevard d\'Anfa, Casablanca, Maroc',
      phone: '+212 5 22 23 44 55',
      email: 'casablanca@auramodels.com',
      image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 md:px-8">
      
      {/* Editorial Header */}
      <div className="max-w-3xl mb-16">
        <span className="text-white text-xs tracking-[0.3em] font-mono block mb-2 uppercase">L'AGENCE - NOTRE PHILOSOPHIE</span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
          Représenter l'Élite de la Beauté Africaine
        </h2>
        <p className="text-gray-400 text-xs md:text-sm mt-4 leading-relaxed font-light">
          AURA Models Africa a été fondée pour combler le fossé entre les espoirs africains et la haute couture internationale. Inspirée par les exigences éditoriales d'instances illustres telles que Ford Models, l'agence identifie, forme, et place l'excellence créative du continent auprès des plus grands directeurs artistiques à Paris, Milan, Londres, et New York.
        </p>
      </div>

      {/* Grid of values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16 border-y border-white/10 py-12">
        <div className="space-y-3">
          <div className="text-white p-2 border border-white/20 w-10 h-10 flex items-center justify-center bg-white/5">
            <ShieldCheck size={20} />
          </div>
          <h3 className="font-sans text-lg font-bold tracking-tight text-white">Rigueur & Déontologie</h3>
          <p className="text-gray-400 text-xs leading-relaxed font-light">
            Nous garantissons un encadrement professionnel strict et bienveillant pour tous nos visages, travaillant en étroite liaison avec les familles et tuteurs.
          </p>
        </div>

        <div className="space-y-3">
          <div className="text-white p-2 border border-white/20 w-10 h-10 flex items-center justify-center bg-white/5">
            <Sparkles size={20} />
          </div>
          <h3 className="font-sans text-lg font-bold tracking-tight text-white">Rayonnement Éditorial</h3>
          <p className="text-gray-400 text-xs leading-relaxed font-light">
            Nos talents participent régulièrement aux campagnes majeures, de Vogue Africa aux défilés prestigieux de l'haute couture africaine et globale.
          </p>
        </div>

        <div className="space-y-3">
          <div className="text-white p-2 border border-white/20 w-10 h-10 flex items-center justify-center bg-white/5">
            <UserCheck size={20} />
          </div>
          <h3 className="font-sans text-lg font-bold tracking-tight text-white">Placement Mondial</h3>
          <p className="text-gray-400 text-xs leading-relaxed font-light">
            AURA maintient des relations stratégiques privilégiées avec les secrétariats européens et américains pour projeter la diversité africaine au sommet.
          </p>
        </div>
      </div>

      {/* Offices Title */}
      <div className="mb-10 text-center">
        <span className="text-white text-[10px] tracking-[0.3em] font-mono block mb-1 uppercase">NOS QUARTIERS GÉNÉRAUX</span>
        <h3 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white uppercase">Bureaux & Contacts</h3>
      </div>

      {/* Offices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {offices.map((office) => (
          <div 
            key={office.city}
            className="group bg-charcoal-black border border-white/10 overflow-hidden transition-all duration-300 hover:border-white/30 flex flex-col md:flex-row h-full"
          >
            {/* Office Architectural representation image */}
            <div className="md:w-1/3 min-h-[160px] relative overflow-hidden bg-studio-dark">
              <img
                src={office.image}
                alt={office.city}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>

            {/* Content info info */}
            <div className="p-6 md:w-2/3 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block mb-1.5">BUREAU</span>
                <h4 className="font-sans text-lg font-bold tracking-tight text-white border-b border-white/10 pb-2 mb-2 uppercase">
                  AURA {office.city}
                </h4>
                
                <div className="space-y-2 mt-3 text-xs text-neutral-400 font-mono">
                  <div className="flex items-start gap-2">
                    <MapPin size={12} className="text-neutral-500 mt-0.5" />
                    <span className="text-[11px] leading-relaxed">{office.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={12} className="text-neutral-500" />
                    <span>{office.phone}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <a 
                  href={`mailto:${office.email}`}
                  className="text-xs font-mono text-neutral-300 hover:text-white transition-colors duration-300 flex items-center gap-1"
                >
                  <Mail size={12} /> Contact Desk: {office.email}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Press inquiries & Bookers contact card */}
      <div className="bg-charcoal-black border border-white/10 p-6 md:p-10 text-center max-w-2xl mx-auto mt-16 space-y-4">
        <Globe className="text-white mx-auto" size={32} />
        <h4 className="font-sans text-xl font-bold tracking-tight uppercase text-white">Inscriptions Presse & Partenariat</h4>
        <p className="text-xs text-neutral-400 leading-relaxed max-w-md mx-auto">
          Pour toute demande d'intégration de notre réseau d'agences, demande d'interviews de nos mannequins vedettes ou partenariats de défilés, contactez notre secrétariat général à l'adresse suivante :
        </p>
        <span className="font-mono text-sm tracking-wide text-white hover:text-neutral-400 transition-colors block pt-2 cursor-pointer">
          global@auramodels.com
        </span>
      </div>

    </div>
  );
}
