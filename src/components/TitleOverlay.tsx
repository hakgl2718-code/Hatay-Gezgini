import { Download, Film, Play, X } from 'lucide-react';
import { useState } from 'react';

interface TitleOverlayProps {
  onStart: () => void;
}

const TRAILER_URL = './media/hatay_hikaye_fragman.mp4';
const TRAILER_CHAPTERS = [
  { label: 'Giriş', time: 0 },
  { label: 'Kovalamaca', time: 3.6 },
  { label: 'Çatışma', time: 13.6 },
  { label: 'Yunus & Kelepçe', time: 21.6 },
  { label: 'Araca Bindirme', time: 30.2 },
  { label: 'Karakola Sevk', time: 36.0 },
];

export function TitleOverlay({ onStart }: TitleOverlayProps) {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null);
  const [dlStatus, setDlStatus] = useState<string | null>(null);

  const handleDownload = async () => {
    setDlStatus('Hazırlanıyor...');
    try {
      const res = await fetch(TRAILER_URL);
      if (!res.ok) throw new Error('Dosya alınamadı');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'hatay_hikaye_fragman.mp4';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setDlStatus('İndirme başlatıldı: hatay_hikaye_fragman.mp4');
    } catch {
      setDlStatus('Otomatik indirme engellendi; "Doğrudan MP4" bağlantısını kullanabilirsin.');
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-5 sm:p-8">
      {/* Top Right: Subtle Story Trailer Button */}
      <div className="pointer-events-auto flex justify-end">
        <button
          type="button"
          onClick={() => setTrailerOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-300/35 bg-stone-950/85 px-4 py-2 text-xs font-extrabold tracking-wide text-amber-100 shadow-lg transition hover:border-amber-300 hover:bg-stone-900"
        >
          <Film className="h-4 w-4 text-amber-400" />
          Hikaye Fragmanı (MP4)
        </button>
      </div>

      {/* Bottom Center: Only Hakan + Direct Play Button */}
      <div className="pointer-events-auto mb-3 flex flex-col items-center gap-3 self-center sm:mb-5">
        <h1
          data-testid="stage-character-name"
          className="font-display text-center text-3xl font-black tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.88)] sm:text-4xl"
        >
          Hakan
        </h1>
        <button
          type="button"
          data-start="true"
          onClick={(e) => {
            e.currentTarget.blur();
            onStart();
          }}
          aria-label="Oyna"
          title="Oyna"
          className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-amber-500 text-stone-950 shadow-[0_10px_28px_rgba(245,158,11,0.45)] transition-transform hover:scale-105 hover:bg-amber-400 active:scale-95"
        >
          <Play className="ml-0.5 h-7 w-7 fill-stone-950" />
        </button>
      </div>

      {/* Inline Downloadable Story-Mode Trailer Modal */}
      {trailerOpen && (
        <div
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setTrailerOpen(false)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-amber-300/30 bg-stone-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <div>
                <h2 className="font-display text-lg font-extrabold text-amber-50">
                  Hatay 3D · Antakya Operasyonu (Hikaye Modu)
                </h2>
                <p className="text-xs text-amber-200/70">
                  Gerçek oyun içi 3D oynanış fragmanı · Polis &amp; Yunus kovalamacası, çatışma, kelepçe ve karakol
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-amber-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  MP4 İndir
                </button>
                <a
                  href={TRAILER_URL}
                  download="hatay_hikaye_fragman.mp4"
                  className="inline-flex items-center rounded-full border border-white/25 px-3.5 py-2 text-xs font-bold text-stone-100 transition hover:bg-white/10"
                >
                  Doğrudan MP4
                </a>
                <button
                  type="button"
                  onClick={() => setTrailerOpen(false)}
                  aria-label="Kapat"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-stone-200 transition hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full bg-black">
              <video
                ref={setVideoEl}
                controls
                autoPlay
                playsInline
                src={TRAILER_URL}
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3">
              <div className="flex flex-wrap gap-1.5">
                {TRAILER_CHAPTERS.map((ch) => (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => {
                      if (!videoEl) return;
                      videoEl.currentTime = ch.time;
                      videoEl.play().catch(() => {});
                    }}
                    className="cursor-pointer rounded-md border border-blue-400/30 bg-blue-950/60 px-2.5 py-1 text-xs font-bold text-blue-100 transition hover:bg-blue-900/70"
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
              {dlStatus && <span className="text-xs text-amber-200/80">{dlStatus}</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
