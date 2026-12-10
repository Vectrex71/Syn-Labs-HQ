import React, { useState } from 'react';
import { X, Plus, Globe } from 'lucide-react';
import { Service, ServiceCategory, CATEGORIES } from '../data/services';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newService: Service) => void;
}

export const AddServiceModal: React.FC<AddServiceModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [name, setName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('Produktivität & Dev');
  const [shortDescription, setShortDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    let cleanSubdomain = subdomain.trim();
    if (!cleanSubdomain.includes('.')) {
      cleanSubdomain = `${cleanSubdomain.toLowerCase()}.syn-labs.app`;
    }

    const fullUrl = cleanSubdomain.startsWith('http') 
      ? cleanSubdomain 
      : `https://${cleanSubdomain}`;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const newService: Service = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      subdomain: cleanSubdomain.replace(/^https?:\/\//, ''),
      url: fullUrl,
      category: category === 'Alle' ? 'Eigene Dienste' : category,
      shortDescription: shortDescription.trim() || 'Benutzerdefinierter Dienst auf syn-labs.app',
      fullDescription: shortDescription.trim() || 'Eigenständige persönliche Subdomain-Anwendung innerhalb der SYN LABS Infrastruktur.',
      tags: tags.length > 0 ? tags : ['Eigener Dienst', 'syn-labs'],
      status: 'online',
      latencyMs: Math.floor(Math.random() * 20) + 12,
      iconName: 'Custom',
      features: ['Individuelle Subdomain', 'Direktzugriff', 'Cloud-Integration'],
      protocol: 'HTTPS',
      isCustom: true,
      isPinned: false,
      addedAt: new Date().toISOString()
    };

    onAdd(newService);
    setName('');
    setSubdomain('');
    setShortDescription('');
    setTagsInput('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#0d1424] border border-slate-700/80 rounded-xl shadow-2xl p-6 sm:p-8 my-8 text-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/40 text-cyan-400">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Dienst hinzufügen</h2>
              <p className="text-xs text-slate-400 font-mono">Neue Subdomain auf syn-labs.app einbinden</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1">Name des Dienstes *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z.B. NextCloud, Grafana, SynMatrix"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Subdomain oder vollständige URL *</label>
            <div className="flex items-center">
              <input
                type="text"
                required
                value={subdomain}
                onChange={(e) => setSubdomain(e.target.value)}
                placeholder="z.B. matrix.syn-labs.app oder matrix"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white font-mono focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Tipp: Ein einfacher Name (z.B. &quot;matrix&quot;) wird automatisch zu <span className="font-mono text-cyan-400">matrix.syn-labs.app</span> ergänzt.
            </p>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Kategorie</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ServiceCategory)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
            >
              {CATEGORIES.filter((c) => c !== 'Alle').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Kurzbeschreibung</label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="z.B. Zentraler Matrix Synapse Chatserver für sichere Kommunikation"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Tags (kommagetrennt)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="z.B. Matrix, Chat, E2EE, Webhooks"
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Dienst registrieren</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
