import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize, Pause, Play, Square, Volume2, VolumeX, X } from 'lucide-react';

const fmt = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

interface PlayerProps {
  src: string;
  title: string;
  autoPlay?: boolean;
}

/** Custom-control player: visible play/pause and stop, seek, volume, fullscreen. Works with touch. */
export function VideoPlayer({ src, title, autoPlay = false }: PlayerProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [muted, setMuted] = useState(false);
  const [stopped, setStopped] = useState(true);
  const [error, setError] = useState(false);

  const play = useCallback(async () => {
    const v = vid.current;
    if (!v) return;
    try {
      await v.play();
    } catch {
      // Some browsers refuse sound without a gesture. Retry muted so it still plays directly.
      v.muted = true;
      setMuted(true);
      try {
        await v.play();
      } catch {
        /* the visible play button remains */
      }
    }
  }, []);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) void play();
    else v.pause();
  };

  const stop = () => {
    const v = vid.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setTime(0);
    setStopped(true);
  };

  const seek = (val: number) => {
    const v = vid.current;
    if (!v) return;
    v.currentTime = val;
    setTime(val);
  };

  const fullscreen = () => {
    const w = wrap.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    const v = vid.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!w || !v) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (w.requestFullscreen) {
      void w.requestFullscreen();
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen(); // iPhone Safari
    }
  };

  useEffect(() => {
    if (autoPlay) void play();
  }, [autoPlay, play, src]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'k') {
      e.preventDefault();
      toggle();
    } else if (e.key === 'f') {
      fullscreen();
    } else if (e.key === 'm') {
      setMuted((m) => !m);
    } else if (e.key === 'ArrowRight') {
      seek(Math.min(dur, time + 5));
    } else if (e.key === 'ArrowLeft') {
      seek(Math.max(0, time - 5));
    }
  };

  const btn =
    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-[#F5DABF] transition hover:bg-[#F5DABF]/15 focus-visible:bg-[#F5DABF]/15';

  return (
    <div
      ref={wrap}
      tabIndex={0}
      onKeyDown={onKey}
      className="group relative w-full overflow-hidden rounded-sm bg-black outline-none"
      aria-label={`Video player: ${title}`}
    >
      <video
        ref={vid}
        src={`${src}#t=0.1`}
        className="aspect-video w-full bg-black object-contain"
        playsInline
        preload="metadata"
        muted={muted}
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          setStopped(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setStopped(true);
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onError={() => setError(true)}
      >
        <track kind="captions" />
      </video>

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-6 text-center text-sm text-[#F5DABF]">
          This video could not be loaded. Please refresh and try again.
        </div>
      )}

      {/* Big centre play when not playing */}
      {!playing && !error && (
        <button
          type="button"
          onClick={toggle}
          aria-label={stopped ? 'Play video' : 'Resume video'}
          className="absolute inset-0 flex items-center justify-center bg-black/25"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F5DABF] text-[#6C151E] sm:h-24 sm:w-24">
            <Play className="ml-1 h-9 w-9 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}

      {/* Controls: always visible so touch users never lose them */}
      <div className="absolute inset-x-0 bottom-0 bg-[#2a070c]/90 px-2 pb-1.5 pt-1 sm:px-3">
        <input
          type="range"
          min={0}
          max={dur || 0}
          step="0.1"
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Seek"
          className="block h-5 w-full cursor-pointer accent-[#F5DABF]"
        />
        <div className="flex items-center gap-0.5">
          <button type="button" onClick={toggle} className={btn} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause className="h-5 w-5 fill-current" aria-hidden="true" /> : <Play className="h-5 w-5 fill-current" aria-hidden="true" />}
          </button>
          <button type="button" onClick={stop} className={btn} aria-label="Stop">
            <Square className="h-4.5 w-4.5 fill-current" aria-hidden="true" />
          </button>
          <span className="ml-1 select-none text-xs tabular-nums text-[#F5DABF]/85 sm:text-sm">
            {fmt(time)} / {fmt(dur)}
          </span>
          <span className="flex-1" />
          <button type="button" onClick={() => setMuted((m) => !m)} className={btn} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? <VolumeX className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
          </button>
          <button type="button" onClick={fullscreen} className={btn} aria-label="Fullscreen">
            <Maximize className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ModalProps {
  src: string | null;
  title: string;
  description?: string;
  githubUrl?: string;
  onClose: () => void;
}

/** Large forward-facing player. Opens and plays at once from the click that opened it. */
export function VideoModal({ src, title, description, githubUrl, onClose }: ModalProps) {
  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [src, onClose]);

  if (!src) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} workflow video`}
      className="video-modal-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-[#1c0508]/95 p-3 sm:p-8"
      onClick={onClose}
    >
      <div className="video-modal-content w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <div className="video-modal-heading mb-3 flex items-center justify-between gap-4">
          <p className="min-w-0 truncate font-display text-lg font-bold text-[#F5DABF] sm:text-2xl">{title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#F5DABF] text-[#6C151E] transition hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(260px,0.85fr)]">
          <div className="video-modal-player"><VideoPlayer src={src} title={title} autoPlay /></div>
          <aside className="video-modal-details rounded-sm border border-[#F5DABF]/20 bg-[#4a0e15] p-5 sm:p-6">
            <p className="workflow-text-reveal workflow-text-delay-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5DABF]/55">Workflow overview</p>
            <h3 className="workflow-text-reveal workflow-text-delay-2 mt-3 font-display text-xl font-bold text-[#F5DABF]">{title}</h3>
            <p className="workflow-text-reveal workflow-text-delay-3 mt-3 text-sm leading-7 text-[#F5DABF]/80">
              {description || 'This workflow connects the steps shown in the video into one organised process.'}
            </p>
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="workflow-text-reveal workflow-text-delay-4 mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[#F5DABF]/50 pb-1 text-sm font-semibold text-[#F5DABF] transition hover:border-[#F5DABF] hover:text-white">
                View GitHub Repository <span aria-hidden="true">↗</span>
              </a>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
