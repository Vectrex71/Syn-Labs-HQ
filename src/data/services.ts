export interface Service {
  id: string;
  name: string;
  subdomain: string;
  url: string;
  image?: string;
  githubUrl?: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  status: 'online' | 'active' | 'beta' | 'maintenance';
  latencyMs: number;
  iconName: 'Syntracker' | 'DriveDeck' | 'CineTube' | 'Visualizer' | 'RSSer' | 'RomManager' | 'Custom';
  features: string[];
  port?: number;
  protocol?: 'HTTPS' | 'WSS' | 'HTTP';
  isPinned?: boolean;
  isCustom?: boolean;
  addedAt?: string;
}

export type ServiceCategory = 
  | 'Alle'
  | 'Produktivität & Dev'
  | 'Cloud & Speicher'
  | 'Medien & Streaming'
  | 'Audio & Grafik'
  | 'News & Feeds'
  | 'Gaming & Emulation'
  | 'Eigene Dienste';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'syntracker',
    name: 'Syntracker',
    subdomain: 'syntracker.syn-labs.app',
    url: 'https://syntracker.syn-labs.app',
    image: '/Syntracker.jpg',
    githubUrl: 'https://github.com/Vectrex71/Syn-Tracker',
    category: 'Audio & Grafik',
    shortDescription: 'Digital Audio Workstation (DAW) mit bis zu 16 Tracks, Amiga MOD-Kompatibilität sowie C64-, Game Boy-, NES- und Mega Drive-Synths.',
    fullDescription: 'Syntracker ist eine vollwertige Tracker-DAW für Chiptune- und Tracker-Kompositionen. Unterstützt bis zu 16 polyphone Spuren, Amiga MOD-File Kompatibilität sowie die Emulation klassischer Soundchips (C64 SID, Game Boy, NES und Sega Mega Drive Synths).',
    tags: ['16-Track DAW', 'Amiga MOD', 'C64 SID', 'NES & Mega Drive'],
    status: 'online',
    latencyMs: 14,
    iconName: 'Syntracker',
    features: ['Bis zu 16 Tracks', 'Amiga MOD File Import & Playback', 'C64, Game Boy & NES Synths', 'Sega Mega Drive FM Synthese'],
    protocol: 'HTTPS',
    isPinned: true
  },
  {
    id: 'drivedeck',
    name: 'DriveDeck',
    subdomain: 'drivedeck.syn-labs.app',
    url: 'https://drivedeck.syn-labs.app',
    image: '/Drivedeck.jpg',
    githubUrl: 'https://github.com/Vectrex71/DriveDeck',
    category: 'Cloud & Speicher',
    shortDescription: 'Eine Notiz- und Projektverwaltungs-App im Stile von Notion, aber mit GDrive als Speicher.',
    fullDescription: 'Eine Notiz- und Projektverwaltungs-App im Stile von Notion, aber mit Google Drive als Speicher.',
    tags: ['Notizen', 'Projekte', 'Notion-Style', 'GDrive'],
    status: 'online',
    latencyMs: 19,
    iconName: 'DriveDeck',
    features: ['Notion-ähnliche Notizverwaltung', 'Projekt- und Task-Management', 'Google Drive Integration', 'Nahtlose Synchronisation'],
    protocol: 'HTTPS',
    isPinned: true
  },
  {
    id: 'cinetube',
    name: 'CineTube',
    subdomain: 'cinetube.syn-labs.app',
    url: 'https://cinetube.syn-labs.app',
    image: '/cinetube.jpg',
    githubUrl: 'https://github.com/Vectrex71/Cinetube',
    category: 'Medien & Streaming',
    shortDescription: 'Persönliche Streaming-Plattform und Medienbibliothek für Filme, Videos und Serien im Web.',
    fullDescription: 'CineTube bietet eine reaktionsschnelle Video-Streaming-Erfahrung mit nativer 4K-Unterstützung, Kapitelauswahl, Untertitel-Engine und intelligenter Merkliste für die heimische Mediensammlung.',
    tags: ['Video Player', 'Streaming', 'Mediathek', 'H.265 / AV1'],
    status: 'online',
    latencyMs: 23,
    iconName: 'CineTube',
    features: ['4K / HDR Transcoding', 'Automatische Untertitel', 'Fortschritts-Synchronisation', 'Kuratierte Playlists'],
    protocol: 'HTTPS',
    isPinned: false
  },
  {
    id: 'visualizer',
    name: 'Visualizer',
    subdomain: 'visualizer.syn-labs.app',
    url: 'https://visualizer.syn-labs.app',
    image: '/Visualizer.jpg',
    githubUrl: 'https://github.com/Vectrex71/Music-Visualizer',
    category: 'Audio & Grafik',
    shortDescription: 'Echtzeit-Audio- und Datenvisualisierungs-Toolbox mit Frequenz-Oszilloskopen und WebGL-Canvas.',
    fullDescription: 'Das Visualizer-Labor generiert hochauflösende 2D- und 3D-Klanglandschaften, FFT-Spektren und Partikelsysteme basierend auf Live-Audio-Eingaben oder vordefinierten Datensätzen.',
    tags: ['Audio DSP', 'FFT Spektrum', 'WebGL / Canvas', 'Oszilloskop'],
    status: 'online',
    latencyMs: 12,
    iconName: 'Visualizer',
    features: ['Echtzeit-FFT Analyse', 'Shader-basierte Partikel', 'MIDI & Mikrofon-Input', 'Preset-Bibliothek'],
    protocol: 'WSS',
    isPinned: false
  },
  {
    id: 'rsser',
    name: 'RSSer',
    subdomain: 'rsser.syn-labs.app',
    url: 'https://rsser.syn-labs.app',
    image: '/RSSer.jpg',
    githubUrl: 'https://github.com/Vectrex71/RSSer',
    category: 'News & Feeds',
    shortDescription: 'News-Aggregator für RSS-Feeds, Podcasts, Radio und YouTube.',
    fullDescription: 'News-Aggregator für RSS-Feeds, Podcasts, Radio und YouTube.',
    tags: ['RSS-Feeds', 'Podcasts', 'Radio', 'YouTube'],
    status: 'online',
    latencyMs: 17,
    iconName: 'RSSer',
    features: ['RSS & Atom Feeds', 'Podcast Player', 'Web-Radio Streams', 'YouTube Feed Integration'],
    protocol: 'HTTPS',
    isPinned: false
  },
  {
    id: 'rom-collection-manager',
    name: 'ROM Collection Manager',
    subdomain: 'rom-collection-manager.ai.studio',
    url: 'https://rom-collection-manager.ai.studio',
    image: '/Rom-collection-manager.jpg',
    githubUrl: 'https://github.com/Vectrex71/Rom-Collection-Manager',
    category: 'Gaming & Emulation',
    shortDescription: 'Organisiert Emulator-ROMs, benennt sie um, verschiebt sie in Collections und hilft aus dem Chaos eine wertige Sammlung zu machen.',
    fullDescription: 'Organisiert Emulator-ROMs, benennt sie um, verschiebt sie in Collections und hilft aus dem Chaos eine wertige Sammlung zu machen.',
    tags: ['Emulator-ROMs', 'Collections', 'Sortieren', 'Sammlung'],
    status: 'online',
    latencyMs: 28,
    iconName: 'RomManager',
    features: ['Automatische Umbenennung', 'Katalogisieren in Collections', 'ROM Integritätsprüfung', 'Saubere Sammlungsstruktur'],
    protocol: 'HTTPS',
    isPinned: true
  }
];

export const CATEGORIES: ServiceCategory[] = [
  'Alle',
  'Produktivität & Dev',
  'Cloud & Speicher',
  'Medien & Streaming',
  'Audio & Grafik',
  'News & Feeds',
  'Gaming & Emulation',
  'Eigene Dienste'
];
