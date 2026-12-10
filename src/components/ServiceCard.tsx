import React, { useState } from 'react';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  Pin, 
  Info, 
  CheckSquare, 
  HardDrive, 
  Film, 
  Activity, 
  Rss, 
  Gamepad2, 
  Globe2, 
  Trash2 
} from 'lucide-react';
import { Service } from '../data/services';

interface ServiceCardProps {
  service: Service;
  onOpenDetails: (service: Service) => void;
  onTogglePin: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onOpenDetails,
  onTogglePin,
  onDelete,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(service.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderIcon = () => {
    const iconClass = "w-5 h-5 text-cyan-400";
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

  return (
    <div className="group relative flex flex-col justify-between bg-[#0e1424] hover:bg-[#121a2f] border border-slate-800/80 hover:border-cyan-500/40 rounded-xl p-5 transition-all duration-200">
      {/* Top Header: Icon, Title & Domain */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900/90 border border-slate-700/60 flex items-center justify-center shrink-0 group-hover:border-cyan-500/30 transition-colors">
              {renderIcon()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                  {service.name}
                </h3>
                {service.isPinned && (
                  <span className="text-[10px] text-cyan-400/80 font-mono">
                    ★
                  </span>
                )}
              </div>
              <a 
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs font-mono text-cyan-400/90 hover:text-cyan-300 hover:underline flex items-center gap-1 mt-0.5"
              >
                <span>{service.subdomain}</span>
              </a>
            </div>
          </div>

          {/* Quick Actions (Pin / Delete if custom) */}
          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onTogglePin(service.id)}
              title={service.isPinned ? "Von Favoriten lösen" : "Als Favorit anheften"}
              className={`p-1.5 rounded-md hover:bg-slate-800 transition-colors ${
                service.isPinned ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Pin className="w-3.5 h-3.5" />
            </button>
            {service.isCustom && onDelete && (
              <button
                onClick={() => onDelete(service.id)}
                title="Dienst entfernen"
                className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Short Description */}
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          {service.shortDescription}
        </p>

        {/* Unboxed Metadata (Zero-Pill Discipline) */}
        <div className="text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1 mb-5">
          <span className="text-slate-300 font-medium">{service.category}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          {service.tags.map((tag, index) => (
            <React.Fragment key={tag}>
              <span>{tag}</span>
              {index < service.tags.length - 1 && (
                <span aria-hidden="true" className="text-slate-600">·</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Bottom Area: Status & Controls */}
      <div className="pt-4 border-t border-slate-800/70 flex items-center justify-between gap-3 text-xs">
        {/* Status & Latency */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>
          <span className="text-slate-300 font-medium">Aktiv</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="font-mono tabular-nums text-slate-400">{service.latencyMs}ms</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyUrl}
            title="URL in Zwischenablage kopieren"
            className="p-1.5 rounded-md bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-600 transition-colors flex items-center gap-1 text-[11px]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Kopiert</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Kopieren</span>
              </>
            )}
          </button>

          <button
            onClick={() => onOpenDetails(service)}
            className="p-1.5 rounded-md bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-600 transition-colors flex items-center gap-1 text-[11px]"
            title="Details & Features"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>

          <a
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1.5 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white font-medium flex items-center gap-1.5 transition-colors text-[11px] whitespace-nowrap shadow-sm"
          >
            <span>Öffnen</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
