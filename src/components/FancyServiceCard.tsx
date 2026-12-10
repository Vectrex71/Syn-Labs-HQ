import React, { useState, useRef } from 'react';
import { 
  ExternalLink, 
  Music, 
  HardDrive, 
  Film, 
  Activity, 
  Rss, 
  Gamepad2, 
  Globe2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Service } from '../data/services';

interface FancyServiceCardProps {
  service: Service;
}

export const FancyServiceCard: React.FC<FancyServiceCardProps> = ({ service }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Subtle 3D tilt calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -((y - centerY) / centerY) * 4; // Gentle tilt
    const rotateY = ((x - centerX) / centerX) * 4;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Domain-specific color accents for neumorphic icon tiles
  const getTheme = () => {
    switch (service.iconName) {
      case 'Syntracker':
        return {
          iconColor: 'text-cyan-600',
          iconBg: 'text-cyan-600',
          accent: 'text-cyan-600',
          badgeBg: 'bg-cyan-50/80 text-cyan-700 border-cyan-200/60',
          highlight: 'rgba(6, 182, 212, 0.12)',
          micro: '16-Track DAW · Amiga MOD'
        };
      case 'DriveDeck':
        return {
          iconColor: 'text-blue-600',
          iconBg: 'text-blue-600',
          accent: 'text-blue-600',
          badgeBg: 'bg-blue-50/80 text-blue-700 border-blue-200/60',
          highlight: 'rgba(37, 99, 235, 0.12)',
          micro: 'Notion-Style & GDrive'
        };
      case 'CineTube':
        return {
          iconColor: 'text-rose-600',
          iconBg: 'text-rose-600',
          accent: 'text-rose-600',
          badgeBg: 'bg-rose-50/80 text-rose-700 border-rose-200/60',
          highlight: 'rgba(225, 29, 72, 0.12)',
          micro: 'Media Player · H.265'
        };
      case 'Visualizer':
        return {
          iconColor: 'text-purple-600',
          iconBg: 'text-purple-600',
          accent: 'text-purple-600',
          badgeBg: 'bg-purple-50/80 text-purple-700 border-purple-200/60',
          highlight: 'rgba(147, 51, 234, 0.12)',
          micro: 'WebGL · FFT Spectrum'
        };
      case 'RSSer':
        return {
          iconColor: 'text-amber-600',
          iconBg: 'text-amber-600',
          accent: 'text-amber-600',
          badgeBg: 'bg-amber-50/80 text-amber-700 border-amber-200/60',
          highlight: 'rgba(217, 119, 6, 0.12)',
          micro: 'Feeds, Podcast, Radio & YouTube'
        };
      case 'RomManager':
        return {
          iconColor: 'text-emerald-600',
          iconBg: 'text-emerald-600',
          accent: 'text-emerald-600',
          badgeBg: 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60',
          highlight: 'rgba(16, 185, 129, 0.12)',
          micro: 'Collections & ROM Organizer'
        };
      default:
        return {
          iconColor: 'text-sky-600',
          iconBg: 'text-sky-600',
          accent: 'text-sky-600',
          badgeBg: 'bg-sky-50/80 text-sky-700 border-sky-200/60',
          highlight: 'rgba(14, 165, 233, 0.12)',
          micro: 'Web Application'
        };
    }
  };

  const theme = getTheme();

  const renderIcon = () => {
    const iconClass = `w-6 h-6 transition-transform duration-300 group-hover:scale-110 ${theme.iconColor}`;
    switch (service.iconName) {
      case 'Syntracker':
        return <Music className={iconClass} />;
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
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-3px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.4s ease-out'
      }}
      className="group relative rounded-3xl bg-[#eef2f7] border border-white/80 transition-all duration-300 shadow-[8px_8px_18px_#c8d4e4,-8px_-8px_18px_#ffffff] hover:shadow-[12px_12px_24px_#c0cde0,-12px_-12px_24px_#ffffff] p-5 sm:p-5.5 flex flex-col justify-between"
    >
      {/* Subtle Neumorphic Light Accent Flare on Mouse Position */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-100 transition-opacity duration-300 z-0"
          style={{
            background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, ${theme.highlight}, transparent 70%)`
          }}
        />
      )}

      {/* TOP HEADER: Squircle Icon, Title & Subtitle, plus Action Buttons */}
      <div className="relative z-10 flex items-start justify-between gap-3 mb-3">
        {/* Left: Embossed Icon + Title + Subtitle */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Neumorphic Raised Squircle Tile for Icon */}
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#eef2f7] border border-white/90 shadow-[4px_4px_9px_#c8d4e4,-4px_-4px_9px_#ffffff] group-hover:shadow-[inset_2px_2px_5px_#c8d4e4,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 flex items-center justify-center shrink-0">
            {renderIcon()}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-base sm:text-[17px] font-bold text-slate-800 tracking-tight leading-tight truncate group-hover:text-sky-700 transition-colors">
                {service.name}
              </h3>
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
            </div>
            <p className="text-[11px] sm:text-xs font-mono text-slate-500 truncate tracking-tight mt-0.5">
              {service.category} · <span className="text-sky-600">{service.subdomain}</span>
            </p>
          </div>
        </div>

        {/* Right: Tactile Neumorphic Action Buttons (GitHub + Launch Link) */}
        <div className="flex items-center gap-2 shrink-0">
          {service.githubUrl && (
            <a
              href={service.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Repository öffnen"
              className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[3px_3px_7px_#c8d4e4,-3px_-3px_7px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] active:shadow-[inset_3px_3px_5px_#c8d4e4,inset_-3px_-3px_5px_#ffffff] text-slate-500 hover:text-slate-900 transition-all flex items-center justify-center cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          )}

          <a
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${service.name} öffnen`}
            className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-xl bg-[#eef2f7] border border-white/80 shadow-[3px_3px_7px_#c8d4e4,-3px_-3px_7px_#ffffff] hover:shadow-[inset_2px_2px_4px_#c8d4e4,inset_-2px_-2px_4px_#ffffff] active:shadow-[inset_3px_3px_5px_#c8d4e4,inset_-3px_-3px_5px_#ffffff] text-slate-500 hover:text-sky-600 transition-all flex items-center justify-center cursor-pointer group/link"
          >
            <ExternalLink className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
          </a>
        </div>
      </div>

      {/* CARD IMAGE PREVIEW: Recessed Neumorphic Bezel */}
      {service.image && (
        <div className="relative z-10 mb-3 h-28 sm:h-32 rounded-2xl overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.12)] border border-slate-200/80 bg-slate-100">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          {/* Subtle gradient sheen */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* DESCRIPTION: Crisp, legible Slate Typography */}
      <div className="relative z-10 flex-1 mb-3">
        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal line-clamp-2">
          {service.shortDescription}
        </p>
      </div>

      {/* BOTTOM FOOTER: Neumorphic Inset Metadata Badge + Quick Details Link */}
      <div className="relative z-10 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-3">
        {/* Left: Status / Feature Badge inside soft recessed well */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#e8edf5] shadow-[inset_1.5px_1.5px_3px_#c8d4e4,inset_-1.5px_-1.5px_3px_#ffffff] text-[10px] sm:text-[11px] font-mono text-slate-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
          <span className="truncate max-w-[210px] sm:max-w-[240px]">{theme.micro}</span>
        </div>

        {/* Right: Direct Launch Link */}
        <a
          href={service.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-sky-600 hover:text-sky-700 transition-colors shrink-0 group/btn"
        >
          <span>Öffnen</span>
          <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
};
