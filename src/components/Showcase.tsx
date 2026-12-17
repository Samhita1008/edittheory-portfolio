import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, CircleDashed, ExternalLink, Github, Play, X } from 'lucide-react';
import { BuildStatus, ShowcaseEntry } from '../types';
import { STATUS_META, getVideoUrl } from '../showcase';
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

export function StatusLegend() {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="What the status labels mean">
      {(Object.keys(STATUS_META) as BuildStatus[]).map((s) => (
        <li key={s} className="rounded-sm bg-[#F5DABF]/[0.07] p-4">
          <StatusBadge status={s} />
          <p className="mt-2 text-sm leading-relaxed text-[#F5DABF]/80">{STATUS_META[s].meaning}</p>
        </li>
      ))}
    </ul>
  );
}

function Stats({ e }: { e: ShowcaseEntry }) {
  const triggers = new Set(e.workflows.map((w) => w.trigger)).size;
  const ai = e.workflows.filter((w) => w.ai).length;
  const items = [
    [e.workflows.length, 'workflows'],
    [triggers, triggers === 1 ? 'trigger type' : 'trigger types'],
    [ai, ai === 1 ? 'AI stage' : 'AI stages'],
  ];
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#F5DABF]/20 pt-4">
      {items.map(([n, l]) => (
        <div key={l as string} className="flex items-baseline gap-1.5">
          <dt className="sr-only">{l}</dt>
          <dd className="font-anton text-2xl leading-none text-[#F5DABF]">{n}</dd>
          <span className="text-xs text-[#F5DABF]/70">{l}</span>
        </div>
      ))}
    </dl>
  );
}

interface CardProps {
  entry: ShowcaseEntry;
  onOpen: (e: ShowcaseEntry) => void;
  onWatch: (e: ShowcaseEntry) => void;
}

function Card({ entry, onOpen, onWatch }: CardProps) {
  const hasVideo = !!getVideoUrl(entry.id);
  return (
    <article id={entry.id} className="flex flex-col rounded-sm bg-[#7c1f29] p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="font-anton text-5xl leading-none text-[#F5DABF]" aria-label={`${entry.kind} ${entry.number}`}>
          {String(entry.number).padStart(2, '0')}
        </span>
        <StatusBadge status={entry.status} />
      </div>
      <p className="mt-5 text-sm text-[#F5DABF]/65">{entry.category}</p>
      <h3 className="mt-1">
        <button
          type="button"
          onClick={() => onOpen(entry)}
          className="text-left font-display text-2xl font-bold leading-tight tracking-tight sm:text-[1.7rem]"
        >
          {entry.title}
        </button>
      </h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#F5DABF]/85">{entry.oneLiner}</p>
      <div className="mt-5">
        <Stats e={entry} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {hasVideo ? (
          <button
            type="button"
            onClick={() => onWatch(entry)}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#F5DABF] px-4 py-2 text-sm font-bold text-[#6C151E] transition hover:bg-white"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Watch workflow
          </button>
        ) : (
          <span className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-dashed border-[#F5DABF]/40 px-4 py-2 text-sm text-[#F5DABF]/70">
            <CircleDashed className="h-4 w-4" aria-hidden="true" /> Video coming soon
          </span>
        )}
        <button
          type="button"
          onClick={() => onOpen(entry)}
          className="group inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold"
        >
          {entry.kind === 'demo' ? 'View blueprint' : 'View build'}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </article>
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
        <h2 className="mt-2 font-display text-[clamp(2.2rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-tight">{heading}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#F5DABF]/80">{intro}</p>
        <StatusLegend />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {entries.map((e) => (
            <Card key={e.id} entry={e} onOpen={onOpen} onWatch={onWatch} />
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
