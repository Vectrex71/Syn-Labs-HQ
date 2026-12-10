import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowUpRight, 
  Search,
  ExternalLink,
  Shield,
  FileText,
  Mail,
  X,
  Copy,
  Check,
  Send,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import { INITIAL_SERVICES, Service } from './data/services';
import { FancyServiceCard } from './components/FancyServiceCard';
import { AmbientBackground } from './components/AmbientBackground';

export default function App() {
  const [services] = useState<Service[]>(INITIAL_SERVICES);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Global mouse position for soft ambient glow
  const [globalMouse, setGlobalMouse] = useState({ x: -1000, y: -1000 });

  // Modals for Impressum, Datenschutz, Kontakt
  const [activeModal, setActiveModal] = useState<'impressum' | 'datenschutz' | 'kontakt' | null>(null);

  // Contact modal state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      setGlobalMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hj.wuethrich@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(contactSubject || 'Anfrage über syn-labs.app');
    const mailtoBody = encodeURIComponent(contactMessage);
    window.location.href = `mailto:hj.wuethrich@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setMessageSent(true);
  };

  // Filtered services by search query
  const filteredServices = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return services;
    return services.filter(service => 
      service.name.toLowerCase().includes(query) ||
      service.subdomain.toLowerCase().includes(query) ||
      service.shortDescription.toLowerCase().includes(query) ||
      service.category.toLowerCase().includes(query)
    );
  }, [services, searchQuery]);

  return (
    <div className="relative min-h-screen bg-[#eef2f7] text-slate-800 flex flex-col justify-between overflow-x-hidden selection:bg-sky-500/20 selection:text-sky-800">
      
      {/* Soft Ambient Light Pastel Atmosphere in Background */}
      <AmbientBackground />

      {/* Global Cursor Spotlight Soft Radial Highlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(750px circle at ${globalMouse.x}px ${globalMouse.y}px, rgba(14, 165, 233, 0.07), rgba(99, 102, 241, 0.04) 45%, transparent 75%)`
        }}
      />

      {/* Top Header: Fixed to Viewport, Light Neumorphism with Frosted Glass */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/80 bg-[#eef2f7]/85 backdrop-blur-xl shadow-[0_4px_20px_rgba(163,177,198,0.22)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Brand with Embossed Neumorphic Icon Tile */}
          <div className="flex items-center gap-3">
            <div className="w-8.5 h-8.5 rounded-xl bg-[#eef2f7] border border-white/90 shadow-[3px_3px_6px_#c8d4e4,-3px_-3px_6px_#ffffff] flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.7)] animate-pulse" />
            </div>
            <div className="font-display font-extrabold text-lg tracking-tight text-slate-800">
              syn-labs<span className="text-sky-600">.app</span>
            </div>
          </div>

          {/* Quick Search Bar with Recessed Inset Neumorphic Well */}
          <div className="hidden sm:flex items-center flex-1 max-w-xs mx-4">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Projekte durchsuchen..."
                className="w-full pl-9 pr-7 py-1.5 rounded-xl bg-[#e8edf5] border border-slate-200/50 shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500/40 transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Header Action: Tactile Neumorphic Quick Contact Trigger */}
          <button
            onClick={() => setActiveModal('kontakt')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#eef2f7] border border-white/90 shadow-[3px_3px_7px_#c8d4e4,-3px_-3px_7px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-xs font-semibold text-slate-700 hover:text-sky-600 transition-all cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-sky-600" />
            <span className="hidden xs:inline">Kontakt</span>
          </button>

        </div>
      </header>

      {/* Main Content Area: Centered between fixed header & footer without scrolling on desktop, scrollable on mobile */}
      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col justify-center my-auto min-h-[calc(100dvh-112px)] pt-20 pb-20 sm:pt-20 sm:pb-20 lg:py-6">
        
        {/* Subtle Central Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm text-slate-500 font-light tracking-wide">
            Zentraler Schnellstart für alle Subdomain-Projekte auf <span className="text-sky-600 font-mono font-medium">*.syn-labs.app</span>
          </p>
        </div>

        {/* 6 Fancy Neumorphic Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4 lg:gap-5">
            {filteredServices.map((service) => (
              <FancyServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-4 rounded-3xl bg-[#eef2f7] shadow-[inset_3px_3px_6px_#c8d4e4,inset_-3px_-3px_6px_#ffffff] border border-white/80 max-w-md mx-auto">
            <p className="text-sm text-slate-500 mb-3">Keine Projekte für "{searchQuery}" gefunden.</p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-4 py-1.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_6px_#c8d4e4,-3px_-3px_6px_#ffffff] text-xs font-semibold text-sky-600 hover:text-sky-700"
            >
              Suche zurücksetzen
            </button>
          </div>
        )}

      </main>

      {/* Minimalistic High-Fidelity Light Neumorphic Footer: Fixed to Bottom of Viewport */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-white/80 bg-[#eef2f7]/85 backdrop-blur-xl py-3 sm:py-3.5 shadow-[0_-4px_20px_rgba(163,177,198,0.22)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-5 text-xs text-slate-500">
          
          {/* Creator & CV Link */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs">Entwickelt von</span>
            <a
              href="https://hj-wuethrich.cv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:text-sky-700 font-semibold hover:underline flex items-center gap-1 text-[11px] sm:text-xs"
            >
              <span>H.J. Wüthrich (hj-wuethrich.cv)</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Legal Triggers (Impressum, Datenschutz, Kontakt) */}
          <div className="flex items-center gap-4 sm:gap-5 text-[11px] sm:text-xs font-medium">
            <button
              onClick={() => setActiveModal('impressum')}
              className="hover:text-slate-800 transition-colors cursor-pointer"
            >
              Impressum
            </button>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <button
              onClick={() => setActiveModal('datenschutz')}
              className="hover:text-slate-800 transition-colors cursor-pointer"
            >
              Datenschutz
            </button>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <button
              onClick={() => setActiveModal('kontakt')}
              className="hover:text-slate-800 transition-colors cursor-pointer"
            >
              Kontakt
            </button>
          </div>

          {/* Domain Copyright */}
          <div className="text-slate-400 font-mono text-[10px] sm:text-[11px]">
            © {new Date().getFullYear()} syn-labs.app
          </div>

        </div>
      </footer>

      {/* ================= MODALS (Neumorphic Elevated Cards) ================= */}

      {/* Impressum Modal */}
      {activeModal === 'impressum' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#eef2f7] border border-white/90 rounded-3xl p-6 sm:p-7 shadow-[14px_14px_30px_#b8c6d8,-14px_-14px_30px_#ffffff] text-slate-700">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[2px_2px_5px_#c8d4e4,-2px_-2px_5px_#ffffff] flex items-center justify-center">
                  <FileText className="w-4 h-4 text-sky-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Impressum</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="w-7 h-7 rounded-lg bg-[#eef2f7] border border-white/80 shadow-[2px_2px_4px_#c8d4e4,-2px_-2px_4px_#ffffff] hover:shadow-[inset_1px_1px_3px_#c8d4e4,inset_-1px_-1px_3px_#ffffff] flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-4 text-xs leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Verantwortlich für Inhalt & Betrieb:</h4>
                <p className="font-medium text-slate-900">H.J. Wüthrich</p>
                <p className="text-slate-500">Entwickler & Betreiber von syn-labs.app sowie aller verlinkten Projekte und Subdomains.</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Kontakt:</h4>
                <p>E-Mail: <span className="font-mono text-sky-600 font-medium">hj.wuethrich@gmail.com</span></p>
                <p>Website: <a href="https://hj-wuethrich.cv" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline">https://hj-wuethrich.cv</a></p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Urheberrecht & Eigenentwicklung:</h4>
                <p className="text-slate-500">
                  Alle auf diesem Portal vorgestellten Webanwendungen, Repositories und Subdomains sind persönliche Eigenentwicklungen von H.J. Wüthrich.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/80 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[3px_3px_7px_#c8d4e4,-3px_-3px_7px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-xs font-semibold text-slate-700 transition-all cursor-pointer"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Datenschutz Modal */}
      {activeModal === 'datenschutz' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#eef2f7] border border-white/90 rounded-3xl p-6 sm:p-7 shadow-[14px_14px_30px_#b8c6d8,-14px_-14px_30px_#ffffff] text-slate-700">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[2px_2px_5px_#c8d4e4,-2px_-2px_5px_#ffffff] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Datenschutz</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="w-7 h-7 rounded-lg bg-[#eef2f7] border border-white/80 shadow-[2px_2px_4px_#c8d4e4,-2px_-2px_4px_#ffffff] hover:shadow-[inset_1px_1px_3px_#c8d4e4,inset_-1px_-1px_3px_#ffffff] flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-4 text-xs leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Verantwortlicher:</h4>
                <p>H.J. Wüthrich (E-Mail: <span className="font-mono text-sky-600 font-medium">hj.wuethrich@gmail.com</span>)</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Keine Datenerhebung:</h4>
                <p className="text-slate-500">
                  Auf dieser Plattform werden keinerlei personenbezogene Daten erhoben, gespeichert oder verarbeitet. Es gibt keine Benutzerkonten, kein Tracking, keine Analysedienste und keine Cookies.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">Verschlüsselung:</h4>
                <p className="text-slate-500">
                  Die Übertragung sämtlicher Aufrufe erfolgt ausschließlich verschlüsselt über HTTPS/TLS.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/80 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[3px_3px_7px_#c8d4e4,-3px_-3px_7px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-xs font-semibold text-slate-700 transition-all cursor-pointer"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Kontakt Modal */}
      {activeModal === 'kontakt' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#eef2f7] border border-white/90 rounded-3xl p-6 sm:p-7 shadow-[14px_14px_30px_#b8c6d8,-14px_-14px_30px_#ffffff] text-slate-700">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[2px_2px_5px_#c8d4e4,-2px_-2px_5px_#ffffff] flex items-center justify-center">
                  <Mail className="w-4 h-4 text-sky-600" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Kontakt aufnehmen</h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="w-7 h-7 rounded-lg bg-[#eef2f7] border border-white/80 shadow-[2px_2px_4px_#c8d4e4,-2px_-2px_4px_#ffffff] hover:shadow-[inset_1px_1px_3px_#c8d4e4,inset_-1px_-1px_3px_#ffffff] flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Quick Email Copy Box with Inset Neumorphic Well */}
            <div className="p-3.5 rounded-2xl bg-[#e8edf5] border border-slate-200/60 shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] mb-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] text-slate-400 font-medium">Direkte E-Mail:</div>
                <div className="text-xs font-mono text-sky-700 font-semibold select-all">hj.wuethrich@gmail.com</div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="px-3 py-1.5 rounded-xl bg-[#eef2f7] border border-white/90 shadow-[2px_2px_5px_#c8d4e4,-2px_-2px_5px_#ffffff] hover:shadow-[inset_1.5px_1.5px_3px_#c8d4e4,inset_-1.5px_-1.5px_3px_#ffffff] text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Kopiert' : 'Kopieren'}</span>
              </button>
            </div>

            {/* Direct Form with Inset Inputs */}
            <form onSubmit={handleSendContact} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Betreff</label>
                <input
                  type="text"
                  required
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  placeholder="z.B. Feedback zu syn-labs.app"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#e8edf5] border border-slate-200/60 shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500/50"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-medium mb-1">Nachricht</label>
                <textarea
                  rows={3}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Ihre Nachricht an H.J. Wüthrich..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#e8edf5] border border-slate-200/60 shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500/50 resize-none"
                />
              </div>

              {messageSent && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                  Ihr Standard-Mailprogramm wird mit der verfassten Nachricht geöffnet.
                </div>
              )}

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[3px_3px_6px_#c8d4e4,-3px_-3px_6px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] text-slate-600 text-xs font-semibold transition-all cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-4.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold flex items-center gap-1.5 shadow-[3px_3px_8px_rgba(2,132,199,0.35)] transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Senden</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
