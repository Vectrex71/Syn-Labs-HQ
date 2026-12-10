import React from 'react';
import { Plus, ExternalLink, Activity } from 'lucide-react';

interface HeaderProps {
  onAddService: () => void;
  onOpenStatusModal: () => void;
  onScrollToSection: (id: string) => void;
  servicesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onAddService,
  onOpenStatusModal,
  onScrollToSection,
  servicesCount
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#090D16]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Zone 1: Single text element wordmark */}
        <a 
          href="/" 
          className="text-lg font-bold tracking-tight text-white flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <span className="font-display tracking-tight text-cyan-400">syn-labs.app</span>
        </a>

        {/* Zone 2: Clean text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button 
            onClick={() => onScrollToSection('services-grid')} 
            className="hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Dienste ({servicesCount})
          </button>
          <button 
            onClick={() => onScrollToSection('about-section')} 
            className="hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Über SYN LABS
          </button>
          <button 
            onClick={onOpenStatusModal} 
            className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Health & Ping</span>
          </button>
          <a 
            href="https://hj-wuethrich.cv" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-cyan-300 transition-colors flex items-center gap-1 text-slate-300"
          >
            <span>hj-wuethrich.cv</span>
            <ExternalLink className="w-3 h-3 text-cyan-400" />
          </a>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onAddService}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-sm cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Dienst anlegen</span>
          </button>
        </div>

      </div>
    </header>
  );
};
