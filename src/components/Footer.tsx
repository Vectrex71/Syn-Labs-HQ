import React from 'react';
import { ExternalLink, Mail, Shield, FileText, UserCheck, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenImpressum: () => void;
  onOpenDatenschutz: () => void;
  onOpenKontakt: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenImpressum,
  onOpenDatenschutz,
  onOpenKontakt,
}) => {
  return (
    <footer className="w-full bg-[#070a12] border-t border-slate-800/80 mt-20 text-slate-400 text-sm">
      {/* Top Banner: Prominent CV Link */}
      <div className="border-b border-slate-800/60 bg-gradient-to-r from-cyan-950/20 via-slate-900/40 to-blue-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-semibold text-white tracking-tight">
              Persönliches Portfolio & Lebenslauf
            </h4>
            <p className="text-xs text-slate-400 max-w-xl">
              Alle Dienste auf <span className="font-mono text-cyan-400">*.syn-labs.app</span> werden entwickelt und betrieben von H.J. Wüthrich.
            </p>
          </div>
          <a
            href="https://hj-wuethrich.cv"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700/80 hover:border-cyan-500/50 text-white font-medium text-sm flex items-center gap-2 transition-all shadow-sm shrink-0"
          >
            <span>hj-wuethrich.cv öffnen</span>
            <ArrowUpRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="text-lg font-bold text-white font-display">
              syn-labs.app
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Zentralisiertes Applikations- und Service-Gateway. Private Cloud-Infrastruktur für Software-Entwicklung, Medienstreaming und Datenverarbeitung.
            </p>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-200 tracking-wider uppercase">
              Subdomain-Dienste
            </div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a 
                  href="https://syntracker.syn-labs.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-mono"
                >
                  <span>Syntracker</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://drivedeck.syn-labs.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-mono"
                >
                  <span>DriveDeck</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://cinetube.syn-labs.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-mono"
                >
                  <span>CineTube</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://visualizer.syn-labs.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-mono"
                >
                  <span>Visualizer</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://rsser.syn-labs.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-mono"
                >
                  <span>RSSer</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://rom-collection-manager.synlabs.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1 font-mono"
                >
                  <span>ROM Collection Manager</span>
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Rechtliches & Datenschutz */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-200 tracking-wider uppercase">
              Rechtliches & Compliance
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onOpenImpressum}
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-slate-300 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Impressum</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDatenschutz}
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-slate-300 cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Datenschutzerklärung</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenKontakt}
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-slate-300 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Kontaktinformationen</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Betreiber & Kontakt Direkt */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-200 tracking-wider uppercase">
              Betreiber
            </div>
            <div className="space-y-1.5 text-xs">
              <p className="text-slate-300 font-medium flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>H.J. Wüthrich</span>
              </p>
              <a
                href="mailto:hj.wuethrich@gmail.com"
                className="text-cyan-400 hover:text-cyan-300 transition-colors block font-mono"
              >
                hj.wuethrich@gmail.com
              </a>
              <p className="text-slate-500 text-[11px] pt-1">
                Anfragen bezüglich Zugang, API-Keys oder System-Status werden zeitnah beantwortet.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} syn-labs.app · Alle Rechte vorbehalten.
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenImpressum} 
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Impressum
            </button>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <button 
              onClick={onOpenDatenschutz} 
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Datenschutz
            </button>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <button 
              onClick={onOpenKontakt} 
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Kontakt
            </button>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <a 
              href="https://hj-wuethrich.cv" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              hj-wuethrich.cv
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
