import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, CircleDashed, ExternalLink, Github, Play, X } from 'lucide-react';
import { BuildStatus, ShowcaseEntry } from '../types';
import { STATUS_META, getVideoUrl } from '../showcase';
import { motion } from 'motion/react';
import LineField from './LineField';

const STATUS_STYLE: Record<BuildStatus, string> = {
  completed: 'bg-[#0F3D3A] text-[#F5DABF] border border-[#0F3D3A]',
  'in-progress': 'bg-[#F5DABF] text-[#6C151E] border border-[#F5DABF]',
  concept: 'border border-dashed border-[#F5DABF]/70 text-[#F5DABF]',
};

export function StatusBadge({ status }: { status: BuildStatus }) {
  return (
    <span className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${STATUS_STYLE[status]}`}>
      {STATUS_META[status].label}
    </span>
  );
}

function StatusTag({ status }: { status: BuildStatus }) {
  const dot = status === 'completed' ? 'bg-[#F5DABF]' : status === 'in-progress' ? 'border border-[#F5DABF] bg-[#F5DABF]/40' : 'border border-dashed border-[#F5DABF]/70';
  return (
    <span className="inline-flex items-center gap-2 text-sm text-[#F5DABF]">
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
      {STATUS_META[status].label}
    </span>
  );
}

interface CardProps {
  entry: ShowcaseEntry;
  onOpen: (e: ShowcaseEntry) => void;
  onWatch: (e: ShowcaseEntry) => void;
}

function Row({ entry, onOpen, onWatch }: CardProps) {
  const hasVideo = !!getVideoUrl(entry.id);
  return (
    <motion.article id={entry.id} className="group relative grid gap-5 py-9 md:grid-cols-[88px_minmax(0,1fr)_auto] md:gap-8">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-[#F5DABF]/30"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      />
      <span className="font-anton text-5xl leading-none text-[#F5DABF] md:text-6xl" aria-label={`${entry.kind} ${entry.number}`}>
        {String(entry.number).padStart(2, '0')}
      </span>
      <div className="min-w-0 space-y-3">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#F5DABF]/65">
          <span>{entry.category}</span>
          <StatusTag status={entry.status} />
        </p>
        <h3>
          <button
            type="button"
            onClick={() => onOpen(entry)}
            className="text-left font-display text-[clamp(1.6rem,3.4vw,2.8rem)] font-bold leading-[1.05] tracking-tight"
          >
            {entry.title}
          </button>
        </h3>
        <p className="max-w-3xl text-base leading-relaxed text-[#F5DABF]/85">{entry.oneLiner}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end md:justify-between">
        {hasVideo ? (
          <button
            type="button"
            onClick={() => onWatch(entry)}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#F5DABF] px-4 py-2 text-sm font-bold text-[#6C151E] transition hover:bg-[#fbe9d6]"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Watch
          </button>
        ) : (
          <span className="text-sm text-[#F5DABF]/55">Video coming soon</span>
        )}
        <button type="button" onClick={() => onOpen(entry)} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
          Details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

interface SectionProps {
  id: string;
  bg: string;
  eyebrow: string;
  heading: string;
  intro: string;
  entries: ShowcaseEntry[];
  onOpen: (e: ShowcaseEntry) => void;
  onWatch: (e: ShowcaseEntry) => void;
  children?: React.ReactNode;
}

export function ShowcaseSection({ id, bg, eyebrow, heading, intro, entries, onOpen, onWatch, children }: SectionProps) {
  return (
    <section id={id} className="relative overflow-hidden px-4 py-24 text-[#F5DABF] sm:px-8" style={{ background: bg === "#0F3D3A" ? "rgba(15, 61, 58, 0.86)" : "rgba(108, 21, 30, 0.86)", backdropFilter: "blur(16px)" }}>
      <LineField tone="dark" />
      <div className="relative mx-auto max-w-6xl">
        <p className="text-base">{eyebrow}</p>
        <h2 className="mt-2 font-display text-[clamp(2.2rem,6vw,5rem)] font-bold leading-[0.98] tracking-tight">{heading}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#F5DABF]/80">{intro}</p>
        <div className="mt-12">
          {entries.map((e) => (
            <Row key={e.id} entry={e} onOpen={onOpen} onWatch={onWatch} />
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

interface DetailProps {
  entry: ShowcaseEntry | null;
  onClose: () => void;
  onWatch: (e: ShowcaseEntry) => void;
  onOpenLegacy: (legacyId: string) => void;
}

export function ShowcaseDetail({ entry, onClose, onWatch, onOpenLegacy }: DetailProps) {
  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [entry, onClose]);

  if (!entry) return null;
  const hasVideo = !!getVideoUrl(entry.id);
  const label = entry.kind === 'demo' ? 'Demo' : 'Project';

  const facts: [string, string][] = [
    ['Human approval', entry.humanApproval],
    ['Data store', entry.dataStore],
    ['Owner view', entry.ownerView],
    ['Stack', entry.stack.join(' · ')],
  ];

  return (
    <div role="dialog" aria-modal="true" aria-label={entry.title} className="fixed inset-0 z-50 overflow-y-auto bg-[#4a0e15] text-[#F5DABF]">
      <header className="sticky top-0 z-10 border-b border-[#F5DABF]/15 bg-[#4a0e15]/95 px-4 py-3 backdrop-blur sm:px-10">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 text-sm text-[#F5DABF]/80 hover:text-[#F5DABF]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to {entry.kind === 'demo' ? 'demos' : 'projects'}
          </button>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-[#F5DABF]/10">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-12 px-4 py-10 sm:px-10 sm:py-14">
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#F5DABF]/70">
            <span className="font-anton text-xl text-[#F5DABF]">{String(entry.number).padStart(2, '0')}</span>
            <span>{label} · {entry.category}</span>
            <StatusBadge status={entry.status} />
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-tight">{entry.title}</h2>
          <p className="max-w-2xl text-lg leading-relaxed text-[#F5DABF]/85">{entry.oneLiner}</p>
          <div className="flex flex-wrap items-center gap-3">
            {hasVideo ? (
              <button
                type="button"
                onClick={() => onWatch(entry)}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#F5DABF] px-5 py-2.5 text-sm font-bold text-[#6C151E] transition hover:bg-white"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Watch workflow
              </button>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-dashed border-[#F5DABF]/40 px-4 py-2 text-sm text-[#F5DABF]/70">
                <CircleDashed className="h-4 w-4" aria-hidden="true" /> Workflow video coming soon
              </span>
            )}
            {entry.liveUrl && (
              <a href={entry.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:underline">
                Live demo <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {entry.githubUrl && (
              <a href={entry.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:underline">
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              </a>
            )}
            {entry.legacyId && (
              <button type="button" onClick={() => onOpenLegacy(entry.legacyId!)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:underline">
                Full case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="max-w-2xl rounded-sm border border-[#F5DABF]/25 bg-[#F5DABF]/[0.06] p-4 text-sm leading-relaxed">
            <strong className="font-semibold">Where this stands: </strong>
            {entry.honestyNote}
          </p>
        </section>

        <section className="space-y-3 border-t border-[#F5DABF]/15 pt-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F5DABF]/60">The problem</h3>
          <p className="max-w-2xl text-base leading-relaxed text-[#F5DABF]/85">{entry.problem}</p>
        </section>

        <section className="space-y-5 border-t border-[#F5DABF]/15 pt-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F5DABF]/60">
            {entry.workflows.length} connected workflows
          </h3>
          <ol className="space-y-4">
            {entry.workflows.map((w, i) => (
              <li key={w.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-[#F5DABF]/10 pb-4 last:border-0 sm:grid-cols-[3.5rem_minmax(0,1fr)]">
                <span className="font-anton text-2xl text-[#F5DABF]/70">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="font-display text-lg font-bold">{w.name}</h4>
                    <span className="rounded-sm bg-[#F5DABF]/10 px-2 py-0.5 text-xs">Trigger: {w.trigger}</span>
                    <span className={`inline-flex items-center gap-1 text-xs ${w.state === 'built' ? 'text-[#F5DABF]' : 'text-[#F5DABF]/60'}`}>
                      {w.state === 'built' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />}
                      {w.state === 'built' ? 'Built' : 'Planned'}
                    </span>
                  </div>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#F5DABF]/80">{w.does}</p>
                  {w.ai && <p className="mt-1 text-sm text-[#F5DABF]/65">AI stage: {w.ai}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-4 border-t border-[#F5DABF]/15 pt-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F5DABF]/60">How it is controlled</h3>
          <dl className="grid gap-5 sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm font-semibold">{k}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-[#F5DABF]/80">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
