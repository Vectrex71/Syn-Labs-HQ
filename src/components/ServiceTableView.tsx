import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Pin, Info, Trash2 } from 'lucide-react';
import { Service } from '../data/services';

interface ServiceTableViewProps {
  services: Service[];
  onOpenDetails: (service: Service) => void;
  onTogglePin: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const ServiceTableView: React.FC<ServiceTableViewProps> = ({
  services,
  onOpenDetails,
  onTogglePin,
  onDelete,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-[#0e1424]">
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-medium">
          <tr>
            <th className="py-3.5 px-4 w-10"></th>
            <th className="py-3.5 px-4">Dienst & Subdomain</th>
            <th className="py-3.5 px-4">Kategorie</th>
            <th className="py-3.5 px-4 hidden md:table-cell">Beschreibung</th>
            <th className="py-3.5 px-4">Status & Latenz</th>
            <th className="py-3.5 px-4 text-right">Aktionen</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {services.map((svc) => (
            <tr 
              key={svc.id}
              className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
              onClick={() => onOpenDetails(svc)}
            >
              {/* Pin */}
              <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => onTogglePin(svc.id)}
                  title={svc.isPinned ? "Angeheftet" : "Anheften"}
                  className={`p-1 rounded transition-colors ${
                    svc.isPinned ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'
                  }`}
                >
                  <Pin className="w-3.5 h-3.5" />
                </button>
              </td>

              {/* Service Name & Subdomain */}
              <td className="py-3 px-4">
                <div className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {svc.name}
                </div>
                <div className="font-mono text-[11px] text-cyan-400/90 mt-0.5">
                  {svc.subdomain}
                </div>
              </td>

              {/* Category */}
              <td className="py-3 px-4 text-slate-300 whitespace-nowrap">
                {svc.category}
              </td>

              {/* Description & Tags (Zero-Pill) */}
              <td className="py-3 px-4 hidden md:table-cell text-slate-400 max-w-xs">
                <div className="truncate text-slate-300 mb-0.5">
                  {svc.shortDescription}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {svc.tags.join(' · ')}
                </div>
              </td>

              {/* Status & Latency */}
              <td className="py-3 px-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.5)]"></span>
                  <span className="text-slate-300 font-medium">Aktiv</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="font-mono tabular-nums text-slate-400">{svc.latencyMs}ms</span>
                </div>
              </td>

              {/* Actions */}
              <td className="py-3 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    onClick={(e) => handleCopy(svc.id, svc.url, e)}
                    className="p-1.5 rounded-md bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white transition-colors"
                    title="URL kopieren"
                  >
                    {copiedId === svc.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    onClick={() => onOpenDetails(svc)}
                    className="p-1.5 rounded-md bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white transition-colors"
                    title="Details anzeigen"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>

                  {svc.isCustom && onDelete && (
                    <button
                      onClick={() => onDelete(svc.id)}
                      className="p-1.5 rounded-md bg-slate-900 border border-slate-700/80 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Entfernen"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <a
                    href={svc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white font-medium flex items-center gap-1 transition-colors text-[11px] ml-1"
                  >
                    <span>Start</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
