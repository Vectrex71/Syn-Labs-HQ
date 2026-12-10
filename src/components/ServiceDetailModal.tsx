import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  ShieldCheck, 
  Terminal, 
  CheckSquare, 
  HardDrive, 
  Film, 
  Activity, 
  Rss, 
  Gamepad2, 
  Globe2 
} from 'lucide-react';
import { Service } from '../data/services';

interface ServiceDetailModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  isOpen,
  onClose,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  if (!isOpen || !service) return null;

  const renderIcon = () => {
    const iconClass = "w-6 h-6 text-cyan-400";
    switch (service.iconName) {
      case 'Syntracker':
        return <CheckSquare className={iconClass} />;
      case 'DriveDeck':
        return <HardDrive className={iconClass} />;
      case 'CineTube':
        return <Film className={iconClass} />;
      case 'Visualizer':
        return <Activity className={iconClass} />;
      case 'RSSer':
        return <Rss className={iconClass} />;
      case 'RomManager':
        return <Gamepad2 className={iconClass} />;
      default:
        return <Globe2 className={iconClass} />;
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(service.url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const curlCmd = `curl -I ${service.url}`;

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(curlCmd);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d1424] border border-slate-700/80 rounded-xl shadow-2xl p-6 sm:p-8 my-8 text-slate-200">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-slate-800/80 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/70 flex items-center justify-center shrink-0">
              {renderIcon()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white tracking-tight">{service.name}</h2>
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>Betriebsbereit</span>
                </div>
              </div>
              <a
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 mt-0.5"
              >
                <span>{service.url}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 text-sm text-slate-300">
          
          {/* Detailed Description */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
              Dienstbeschreibung
            </h3>
            <p className="text-sm leading-relaxed text-slate-200 bg-slate-900/60 p-4 rounded-lg border border-slate-800/80">
              {service.fullDescription}
            </p>
          </div>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
                Hauptfunktionen & Module
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.features.map((feat, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/40 border border-slate-800 text-xs text-slate-300"
                  >
                    <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Specs */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
              Technische Spezifikationen
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800">
                <span className="text-slate-500 block mb-1">Kategorie</span>
                <span className="font-medium text-slate-200">{service.category}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800">
                <span className="text-slate-500 block mb-1">Protokoll</span>
                <span className="font-mono text-cyan-400">{service.protocol || 'HTTPS'}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800">
                <span className="text-slate-500 block mb-1">Latenz (Ping)</span>
                <span className="font-mono tabular-nums text-slate-200">{service.latencyMs}ms</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800">
                <span className="text-slate-500 block mb-1">SSL Zertifikat</span>
                <span className="text-emerald-400 font-medium">Gültig (TLS 1.3)</span>
              </div>
            </div>
          </div>

          {/* Terminal Curl Check */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>CLI Schnellabfrage</span>
              </span>
              <button
                onClick={handleCopyCurl}
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
              >
                {copiedCurl ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedCurl ? 'Kopiert' : 'Befehl kopieren'}</span>
              </button>
            </div>
            <div className="p-3 rounded-lg bg-[#070a12] border border-slate-800 font-mono text-xs text-slate-300 flex items-center justify-between">
              <span className="text-cyan-300 select-all">$ {curlCmd}</span>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={handleCopyUrl}
            className="px-3 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedUrl ? 'URL kopiert' : 'URL kopieren'}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              Schließen
            </button>
            <a
              href={service.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span>Dienst im neuen Tab starten</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
