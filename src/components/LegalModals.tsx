import React, { useState } from 'react';
import { X, Mail, Shield, FileText, Check, Copy, ExternalLink, Activity, Send } from 'lucide-react';
import { Service } from '../data/services';

interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// 1. Impressum Modal
export const ImpressumModal: React.FC<BaseModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d1424] border border-slate-700/80 rounded-xl shadow-2xl p-6 sm:p-8 my-8 text-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/40 text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Impressum</h2>
              <p className="text-xs text-slate-400 font-mono">syn-labs.app & Subdomains</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed max-h-[68vh] overflow-y-auto pr-2">
          <section>
            <h3 className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Angaben gemäß § 5 TMG / Art. 3 Abs. 1 lit. s UWG
            </h3>
            <p className="font-medium text-white">H.J. Wüthrich</p>
            <p className="text-slate-400">Software Engineering & Cloud Architecture</p>
            <p className="text-slate-400">Betreiber von syn-labs.app und assoziierten Subdomains</p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Kontakt
            </h3>
            <p>
              E-Mail:{' '}
              <a href="mailto:hj.wuethrich@gmail.com" className="text-cyan-400 hover:underline font-mono">
                hj.wuethrich@gmail.com
              </a>
            </p>
            <p>
              Website & Lebenslauf:{' '}
              <a
                href="https://hj-wuethrich.cv"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline font-mono"
              >
                https://hj-wuethrich.cv
              </a>
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Verantwortlich für redaktionelle Inhalte
            </h3>
            <p>H.J. Wüthrich</p>
            <p className="text-slate-400 text-xs mt-1">
              Verantwortlich für die Inhalte auf dieser Domain sowie den Subdomain-Instanzen von syn-labs.app (Syntracker, DriveDeck, CineTube, Visualizer, RSSer, ROM Collection Manager).
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Haftung für Inhalte
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter sind wir gemäß den allgemeinen Gesetzen für eigene Inhalte auf diesen Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Haftung für externe Links
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Urheberrecht
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
};

// 2. Datenschutz Modal
export const DatenschutzModal: React.FC<BaseModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d1424] border border-slate-700/80 rounded-xl shadow-2xl p-6 sm:p-8 my-8 text-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/40 text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Datenschutzerklärung</h2>
              <p className="text-xs text-slate-400 font-mono">DSGVO & Schweizer Datenschutzgesetz (revDSG)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed max-h-[68vh] overflow-y-auto pr-2">
          <section>
            <h3 className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2">
              1. Grundsatz & Verantwortlicher
            </h3>
            <p className="text-xs text-slate-300 leading-normal">
              Der Schutz Ihrer persönlichen Daten ist uns ein zentrales Anliegen. Diese Webseite dient als zentrales Hub und Dashboard für Dienste unter der Domain <span className="font-mono text-cyan-400">syn-labs.app</span>.
            </p>
            <div className="mt-2 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <p className="font-medium text-white">Verantwortliche Stelle:</p>
              <p className="text-slate-400">H.J. Wüthrich</p>
              <p className="text-slate-400">E-Mail: <span className="font-mono text-cyan-400">hj.wuethrich@gmail.com</span></p>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2">
              2. Datenerfassung auf dieser Webseite
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Dieses Dashboard setzt <strong className="text-slate-200">keine Tracking-Cookies, keine Werbenetzwerke und keine Third-Party-Analytics</strong> (wie Google Analytics oder Meta Pixel) ein.
            </p>
            <p className="text-xs text-slate-400 leading-normal mt-2">
              Ihre vorgenommenen Anpassungen (wie z.B. angeheftete Favoriten oder eigene eingetragene Subdomains) werden ausschließlich lokal in Ihrem Browser (<span className="font-mono text-cyan-400">localStorage</span>) gespeichert und verlassen zu keinem Zeitpunkt Ihr Endgerät.
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2">
              3. Server-Log-Dateien & SSL/TLS-Verschlüsselung
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Beim Zugriff auf syn-labs.app erhebt und speichert der Hostinganbieter automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt (Browsertyp, Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage, IP-Adresse). Dies dient ausschließlich der technischen Stabilität und Sicherheit der Systeme.
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2">
              4. Kontaktaufnahme
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Wenn Sie uns per E-Mail kontaktieren, wird Ihre E-Mail inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2">
              5. Ihre Rechte
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung oder Löschung dieser Daten. Wenden Sie sich hierzu bitte direkt an <span className="font-mono text-cyan-400">hj.wuethrich@gmail.com</span>.
            </p>
          </section>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            Verstanden
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Kontakt Modal
export const KontaktModal: React.FC<BaseModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  if (!isOpen) return null;

  const copyEmail = () => {
    navigator.clipboard.writeText('hj.wuethrich@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(subject || 'Anfrage über syn-labs.app');
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nE-Mail: ${email}\n\nNachricht:\n${message}`
    );
    window.location.href = `mailto:hj.wuethrich@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSentSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#0d1424] border border-slate-700/80 rounded-xl shadow-2xl p-6 sm:p-8 my-8 text-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/40 text-cyan-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Kontaktinformationen</h2>
              <p className="text-xs text-slate-400">H.J. Wüthrich · syn-labs.app</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Email & CV Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="p-4 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs text-slate-400 mb-1">Direkte E-Mail</div>
              <div className="text-xs font-mono text-cyan-400 truncate">hj.wuethrich@gmail.com</div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <a
                href="mailto:hj.wuethrich@gmail.com"
                className="px-2.5 py-1 text-[11px] rounded bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-colors"
              >
                Mail senden
              </a>
              <button
                onClick={copyEmail}
                className="p-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 px-2"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Kopiert' : 'Kopieren'}</span>
              </button>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs text-slate-400 mb-1">Persönliches Profil & CV</div>
              <div className="text-xs font-mono text-white truncate">hj-wuethrich.cv</div>
            </div>
            <div className="mt-3">
              <a
                href="https://hj-wuethrich.cv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 font-medium transition-colors border border-slate-700"
              >
                <span>CV öffnen</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Quick Message Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-xs font-semibold text-slate-300 tracking-wider uppercase">
            Direktnachricht verfassen
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Ihr Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="z.B. Alex Müller"
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Ihre E-Mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@beispiel.de"
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Betreff</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="z.B. Anfrage zu Syntracker / API-Zugang"
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Nachricht</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ihre Nachricht an H.J. Wüthrich..."
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
            ></textarea>
          </div>

          {sentSuccess && (
            <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-800/60 text-xs text-emerald-300 flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Ihr E-Mail-Programm wurde mit den vorausgefüllten Daten geöffnet!</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              Antwort erfolgt gewöhnlich innerhalb von 24h.
            </span>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Nachricht vorbereiten</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 4. Status & Ping Monitor Modal
interface StatusModalProps extends BaseModalProps {
  services: Service[];
  onRefreshPing: () => void;
}

export const StatusModal: React.FC<StatusModalProps> = ({ isOpen, onClose, services, onRefreshPing }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d1424] border border-slate-700/80 rounded-xl shadow-2xl p-6 sm:p-8 my-8 text-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/40 text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">System- & Subdomain-Status</h2>
              <p className="text-xs text-slate-400 font-mono">syn-labs.app Infrastruktur</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-5 flex items-center justify-between bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
            <span className="text-xs text-slate-200 font-medium">Alle Subdomains betriebsbereit & erreichbar</span>
          </div>
          <button
            onClick={onRefreshPing}
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Neu messen
          </button>
        </div>

        <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-white">{svc.name}</div>
                <div className="text-[11px] font-mono text-slate-400">{svc.subdomain}</div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-slate-300">Online</span>
                </div>
                <div className="font-mono tabular-nums text-cyan-400 min-w-12 text-right">
                  {svc.latencyMs}ms
                </div>
                <a
                  href={svc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors"
                  title="Öffnen"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
};
