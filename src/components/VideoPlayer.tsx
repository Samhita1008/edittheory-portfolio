import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Maximize, Pause, Play, Square, X, Inbox, ScanText, Calculator, FileText, ShieldCheck, Send, Clock3, PackageCheck, ChartNoAxesCombined, GraduationCap, CalendarDays, MessageCircle, ClipboardList, Flame, UserRound, RefreshCw, LayoutDashboard, Globe2, Home, Languages, FileImage, CalendarCheck, BellRing, MapPin, Headset, Stethoscope, CheckCircle2, Clock, Users, Repeat2, HeartPulse } from 'lucide-react';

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
  const [muted, setMuted] = useState(true);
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
        muted={true}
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
  entryId?: string;
  onClose: () => void;
}

/** Large forward-facing player. Opens and plays at once from the click that opened it. */
export function VideoModal({ src, title, description, githubUrl, entryId, onClose }: ModalProps) {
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
          {entryId === "demo-b2b-quotation" ? <B2BQuotationWalkthrough /> : entryId === "demo-study-abroad" ? <StudyAbroadWalkthrough /> : entryId === "demo-real-estate" ? <RealEstateWalkthrough /> : entryId === "demo-clinic" ? <ClinicWalkthrough /> : (
            <aside className="video-modal-details rounded-sm border border-[#F5DABF]/20 bg-[#4a0e15] p-5 sm:p-6">
              <p className="workflow-text-reveal workflow-text-delay-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5DABF]/55">Workflow overview</p>
              <h3 className="workflow-text-reveal workflow-text-delay-2 mt-3 font-display text-xl font-bold text-[#F5DABF]">{title}</h3>
              <p className="workflow-text-reveal workflow-text-delay-3 mt-3 text-sm leading-7 text-[#F5DABF]/80">{description || "This workflow connects the steps shown in the video into one organised process."}</p>
              {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="workflow-text-reveal workflow-text-delay-4 mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[#F5DABF]/50 pb-1 text-sm font-semibold text-[#F5DABF] transition hover:border-[#F5DABF] hover:text-white">View GitHub Repository <span aria-hidden="true">↗</span></a>}
            </aside>
          )}       </div>
      </div>
    </div>
  );
}

const B2B_STEPS = [
  { icon: Inbox, title: "Capture the enquiry", tag: "01 · INTAKE", body: "New requests from IndiaMART, email, WhatsApp or a website form enter one shared queue. The buyer receives an instant acknowledgement." },
  { icon: ScanText, title: "Read the specifications", tag: "02 · AI EXTRACTION", body: "AI structures the product, size, material, quantity, delivery location and required date. If a key detail is missing, it drafts one concise clarification question." },
  { icon: Calculator, title: "Match and calculate", tag: "03 · PRICING RULES", body: "The request is matched against the product catalogue. Deterministic rules apply rate cards, quantity slabs, GST and freight. AI extracts details; it does not calculate prices." },
  { icon: FileText, title: "Prepare the quotation", tag: "04 · QUOTE DRAFT", body: "A branded PDF is generated with line items, taxes, delivery terms, a unique quote number and validity period." },
  { icon: ShieldCheck, title: "Get owner approval", tag: "05 · HUMAN CHECKPOINT", body: "The owner receives the draft with Approve, Edit or Reject actions. Unusual specifications, custom products or uncertain pricing are routed for manual costing." },
  { icon: Send, title: "Send the approved quote", tag: "06 · DELIVERY", body: "Only after approval, the final quotation is sent to the buyer through the agreed channel, such as WhatsApp or email. The send status is logged." },
  { icon: Clock3, title: "Follow up intelligently", tag: "07 · FOLLOW-UP", body: "If there is no reply, reminders can be scheduled for day 1, 3 and 7. A revision request reopens the quote and returns it to approval." },
  { icon: PackageCheck, title: "Hand over the order", tag: "08 · ORDER", body: "When the buyer accepts, the quote is converted into an order record. The owner and dispatch team receive the details needed for fulfilment." },
  { icon: ChartNoAxesCombined, title: "Track the pipeline", tag: "09 · VISIBILITY", body: "A dashboard brings together incoming enquiries, quote turnaround time, quotes sent, acceptance rate and pipeline value." },
];

function B2BQuotationWalkthrough() {
  return (
    <aside className="b2b-walkthrough relative max-h-[72vh] overflow-y-auto rounded-sm border border-[#F5DABF]/20 bg-[#25080d] text-[#F5DABF]">
      <div className="sticky top-0 z-10 border-b border-[#F5DABF]/15 bg-[#25080d]/95 px-5 pb-4 pt-5 backdrop-blur-xl sm:px-6">
        <div className="flex items-center justify-between gap-3"><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5DABF]/55">B2B sales automation · concept flow</p><span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-amber-200">Human-approved</span></div>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">How it works</h3>
        <p className="mt-2 text-xs leading-relaxed text-[#F5DABF]/65">From a buyer’s first message to an approved quote and an order handover.</p>
        <div className="mt-4 rounded-sm border border-[#F5DABF]/15 bg-white/[0.035] p-3"><div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5DABF]/50"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Example buyer enquiry</div><p className="mt-2 text-sm font-medium leading-relaxed">“Need 500 pcs 1-inch SS ball valve, delivery Ahmedabad, by 15th.”</p><div className="mt-3 flex flex-wrap gap-1.5">{["500 pcs","1-inch","SS","Ahmedabad","By 15th"].map((v) => <span key={v} className="rounded-sm bg-[#F5DABF]/10 px-2 py-1 text-[10px] text-[#F5DABF]/80">{v}</span>)}</div></div>
      </div>
      <div className="relative px-5 py-5 sm:px-6"><div className="absolute bottom-8 left-[2.05rem] top-8 w-px bg-gradient-to-b from-amber-200/70 via-[#F5DABF]/25 to-transparent sm:left-[2.3rem]" /><div className="space-y-1">{B2B_STEPS.map((step, i) => { const Icon = step.icon; return <motion.div key={step.tag} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.08 * i }} className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 rounded-sm px-1 py-3 transition-colors hover:bg-white/[0.035] sm:grid-cols-[2.8rem_minmax(0,1fr)]"><div className="relative z-[1] flex h-8 w-8 items-center justify-center rounded-full border border-[#F5DABF]/30 bg-[#25080d] text-amber-200 transition-all duration-300 group-hover:scale-110 group-hover:border-amber-200/80 group-hover:bg-amber-200 group-hover:text-[#25080d]"><Icon size={14} strokeWidth={1.8} /></div><div className="min-w-0 pb-2"><p className="text-[9px] font-semibold tracking-[0.16em] text-amber-200/65">{step.tag}</p><h4 className="mt-1 text-sm font-semibold text-[#F5DABF]">{step.title}</h4><p className="mt-1.5 text-xs leading-[1.7] text-[#F5DABF]/65">{step.body}</p></div></motion.div>; })}</div>
        <div className="mt-4 rounded-sm border border-amber-200/25 bg-amber-200/[0.07] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-amber-100"><ShieldCheck size={15} /> The owner stays in control</div><p className="mt-2 text-xs leading-relaxed text-[#F5DABF]/70">AI reads and organises the request. Pricing follows fixed business rules. A person approves every quotation before it reaches the buyer.</p></div></div>
      <div className="border-t border-[#F5DABF]/15 px-5 py-4 sm:px-6"><p className="text-[10px] leading-relaxed text-[#F5DABF]/45">Illustrative workflow for manufacturers, distributors and B2B traders. Channel integrations, pricing rules and approval actions are configured to each business.</p></div>
    </aside>
  );
}

const STUDY_ABROAD_STEPS = [
  { icon: ClipboardList, title: "Capture the registration", tag: "01 · SIGN-UP", body: "A landing-page form saves the student’s name, phone number, target country and intake in one student record. Other approved registration sources can feed the same record." },
  { icon: MessageCircle, title: "Confirm on WhatsApp", tag: "02 · INSTANT CONFIRMATION", body: "Within seconds, the student receives the webinar date, time and joining link, so they know their registration went through." },
  { icon: CalendarDays, title: "Build up to the webinar", tag: "03 · REMINDER SEQUENCE", body: "Scheduled countdown messages keep the webinar on the student’s radar, followed by a final reminder one hour before it starts. Frequency and consent rules are configured for the consultancy." },
  { icon: Globe2, title: "Answer common questions", tag: "04 · AI ASSISTANT", body: "Students can ask about fees, IELTS, visas and the application process on WhatsApp. The assistant answers only from the consultancy’s approved fact sheet and flags anything it cannot verify." },
  { icon: ScanText, title: "Understand the student’s plans", tag: "05 · REQUIREMENT CAPTURE", body: "During the conversation, it collects intended course, budget, test scores and preferred timeline, then adds those details to the student record." },
  { icon: Flame, title: "Prioritise enquiries", tag: "06 · LEAD QUALIFICATION", body: "The system uses agreed criteria to classify each student as hot, warm or cold, helping the team focus on students who are ready for a conversation." },
  { icon: UserRound, title: "Hand hot leads to a counsellor", tag: "07 · HUMAN HANDOVER", body: "A hot lead is sent to a counsellor with a concise summary of the student’s goals and requirements. The assistant pauses for that student so the counsellor can take over." },
  { icon: RefreshCw, title: "Follow up after the event", tag: "08 · POST-WEBINAR", body: "Attendees receive the replay and an option to book a call. Students who missed the session receive a rebooking link, keeping the next step clear." },
  { icon: LayoutDashboard, title: "See the full funnel", tag: "09 · DASHBOARD", body: "A dashboard brings together registrations, attendance, hot/warm/cold leads and counsellor bookings, so the consultancy can see where students drop off." },
];

function StudyAbroadWalkthrough() {
  return (
    <aside className="b2b-walkthrough relative max-h-[72vh] overflow-y-auto rounded-sm border border-[#F5DABF]/20 bg-[#25080d] text-[#F5DABF]">
      <div className="sticky top-0 z-10 border-b border-[#F5DABF]/15 bg-[#25080d]/95 px-5 pb-4 pt-5 backdrop-blur-xl sm:px-6">
        <div className="flex items-center justify-between gap-3"><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5DABF]/55">Student journey · webinar to counselling</p><span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-200">Human handover</span></div>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">How it works</h3>
        <p className="mt-2 text-xs leading-relaxed text-[#F5DABF]/65">One connected journey from a student’s first sign-up to a conversation with the right counsellor.</p>
        <div className="mt-4 overflow-hidden rounded-sm border border-[#F5DABF]/15 bg-white/[0.035]">
          <div className="flex items-center gap-2 border-b border-[#F5DABF]/10 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5DABF]/50"><GraduationCap size={13} /> Example student journey</div>
          <div className="p-3"><p className="text-sm font-semibold">“Study in Germany” webinar</p><div className="mt-3 grid grid-cols-3 gap-2">{[["01","Register"],["02","Attend"],["03","Counsellor"]].map(([n,label]) => <div key={n} className="rounded-sm bg-[#F5DABF]/[0.07] p-2"><p className="text-[9px] text-amber-200/65">{n}</p><p className="mt-1 text-[10px] font-medium">{label}</p></div>)}</div></div>
        </div>
      </div>
      <div className="relative px-5 py-5 sm:px-6"><div className="absolute bottom-8 left-[2.05rem] top-8 w-px bg-gradient-to-b from-amber-200/70 via-[#F5DABF]/25 to-transparent sm:left-[2.3rem]" /><div className="space-y-1">{STUDY_ABROAD_STEPS.map((step, i) => { const Icon = step.icon; return <motion.div key={step.tag} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.08 * i }} className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 rounded-sm px-1 py-3 transition-colors hover:bg-white/[0.035] sm:grid-cols-[2.8rem_minmax(0,1fr)]"><div className="relative z-[1] flex h-8 w-8 items-center justify-center rounded-full border border-[#F5DABF]/30 bg-[#25080d] text-amber-200 transition-all duration-300 group-hover:scale-110 group-hover:border-amber-200/80 group-hover:bg-amber-200 group-hover:text-[#25080d]"><Icon size={14} strokeWidth={1.8} /></div><div className="min-w-0 pb-2"><p className="text-[9px] font-semibold tracking-[0.16em] text-amber-200/65">{step.tag}</p><h4 className="mt-1 text-sm font-semibold text-[#F5DABF]">{step.title}</h4><p className="mt-1.5 text-xs leading-[1.7] text-[#F5DABF]/65">{step.body}</p></div></motion.div>; })}</div>
        <div className="mt-4 rounded-sm border border-amber-200/25 bg-amber-200/[0.07] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-amber-100"><ShieldCheck size={15} /> Counsellors stay in control</div><p className="mt-2 text-xs leading-relaxed text-[#F5DABF]/70">Answers come from approved consultancy information. Unverified questions are escalated, and the assistant pauses when a counsellor takes over.</p></div></div>
      <div className="border-t border-[#F5DABF]/15 px-5 py-4 sm:px-6"><p className="text-[10px] leading-relaxed text-[#F5DABF]/45">Illustrative workflow for study-abroad consultancies. Webinar schedules, consent rules, approved answers, qualification criteria and counsellor routing are configured to each organisation.</p></div>
    </aside>
  );
}


function RealEstateWalkthrough() {
  const events = [
    { time: "00:04", icon: Inbox, title: "Lead captured", detail: "Meta lead form → Skyline Greens", state: "LOGGED" },
    { time: "00:08", icon: MessageCircle, title: "WhatsApp conversation", detail: "Greeting sent in English / Hindi. Voice note received.", state: "REPLIED" },
    { time: "00:19", icon: Languages, title: "Buyer profile understood", detail: "3 BHK · ₹90L budget · self-use · 3 months", state: "QUALIFIED" },
    { time: "00:29", icon: FileImage, title: "Property details shared", detail: "Brochure, floor plan and price sheet sent.", state: "MATCHED" },
    { time: "00:39", icon: CalendarCheck, title: "Site visit booked", detail: "Sat, 21 Nov · 11:00 AM · Pune", state: "CONFIRMED" },
    { time: "00:51", icon: BellRing, title: "Reminder & reschedule", detail: "24-hour reminder sent. Buyer moved the visit.", state: "UPDATED" },
  ];

  return (
    <aside className="relative max-h-[72vh] overflow-y-auto rounded-sm border border-[#F5DABF]/15 bg-[#17090c] text-[#F5DABF] shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
      <div className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(197,151,94,0.13),transparent_58%)] px-4 pb-4 pt-4 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" /><p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F5DABF]/55">Edit Theory / Property desk</p></div>
          <span className="rounded-full border border-white/15 px-2 py-1 text-[8px] font-semibold tracking-[0.14em] text-[#F5DABF]/55">DEMO DATA</span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div><p className="text-[10px] uppercase tracking-[0.16em] text-[#F5DABF]/45">Lead journey</p><h3 className="mt-1 font-display text-[25px] font-semibold leading-tight tracking-tight">Enquiry to<br/>site visit.</h3></div>
          <div className="rounded-sm border border-emerald-300/20 bg-emerald-300/[0.08] px-3 py-2 text-right"><p className="text-[8px] uppercase tracking-[0.15em] text-emerald-200/60">Lead score</p><p className="mt-0.5 font-display text-2xl font-semibold text-emerald-200">82<span className="ml-1 text-[10px] font-medium">/100</span></p><p className="text-[8px] font-semibold tracking-[0.16em] text-emerald-200">HOT LEAD</p></div>
        </div>
        <div className="mt-4 rounded-sm border border-white/10 bg-white/[0.035] p-3">
          <div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5DABF]/10 text-[11px] font-semibold">RM</div><div><p className="text-xs font-semibold text-[#FFF0DF]">Rahul M.</p><p className="mt-0.5 text-[9px] text-[#F5DABF]/45">New enquiry · Meta Ads</p></div></div><span className="rounded-full bg-white/[0.06] px-2 py-1 text-[9px] text-[#F5DABF]/65">Pune</span></div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
            <div><p className="text-[8px] uppercase tracking-wider text-[#F5DABF]/40">Looking for</p><p className="mt-1 text-[11px] font-semibold">3 BHK</p></div>
            <div><p className="text-[8px] uppercase tracking-wider text-[#F5DABF]/40">Budget</p><p className="mt-1 text-[11px] font-semibold">₹90 lakh</p></div>
            <div><p className="text-[8px] uppercase tracking-wider text-[#F5DABF]/40">Purpose</p><p className="mt-1 text-[11px] font-semibold">Self-use</p></div>
          </div>
        </div>
      </div>
      <div className="px-4 py-4 sm:px-5">
        <div className="mb-3 flex items-center justify-between"><p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F5DABF]/45">What happened</p><p className="text-[9px] text-[#F5DABF]/35">WORKFLOW ACTIVITY</p></div>
        <div className="relative space-y-0">
          <div className="absolute bottom-5 left-[13px] top-4 w-px bg-gradient-to-b from-amber-200/55 via-[#F5DABF]/15 to-transparent" />
          {events.map((event, i) => { const Icon = event.icon; return (
            <motion.div key={event.title} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: i * 0.07 }} className="relative grid grid-cols-[27px_minmax(0,1fr)] gap-3 py-2.5">
              <div className="relative z-[1] mt-0.5 flex h-[27px] w-[27px] items-center justify-center rounded-full border border-[#F5DABF]/20 bg-[#241015] text-amber-200"><Icon size={12} strokeWidth={1.8}/></div>
              <div className="min-w-0 border-b border-white/[0.07] pb-2.5">
                <div className="flex items-center justify-between gap-2"><p className="text-[11px] font-semibold text-[#FFF0DF]">{event.title}</p><span className="shrink-0 text-[8px] tabular-nums text-[#F5DABF]/35">{event.time}</span></div>
                <p className="mt-1 text-[10px] leading-relaxed text-[#F5DABF]/55">{event.detail}</p>
                <span className="mt-1.5 inline-flex rounded-[2px] border border-emerald-200/15 bg-emerald-200/[0.06] px-1.5 py-0.5 text-[7px] font-semibold tracking-[0.13em] text-emerald-200/75">{event.state}</span>
              </div>
            </motion.div>
          ); })}
        </div>
        <div className="mt-3 rounded-sm border border-amber-200/20 bg-amber-200/[0.055] p-3">
          <div className="flex items-center gap-2"><ShieldCheck size={13} className="text-amber-200"/><p className="text-[10px] font-semibold text-amber-100">A person takes it from here</p></div>
          <p className="mt-1.5 text-[9px] leading-relaxed text-[#F5DABF]/55">Hot leads are handed to the assigned agent with the buyer’s requirements and visit details. The team handles the conversation and sale.</p>
        </div>
      </div>
      <div className="border-t border-white/[0.07] px-4 py-3 sm:px-5"><p className="text-[8px] leading-relaxed text-[#F5DABF]/35">Illustrative scenario with dummy contact details. Property inventory, lead sources, scoring rules and calendar availability are configured for each business.</p></div>
    </aside>
  );
}

const CLINIC_STEPS = [
  { icon: CalendarCheck, title: "Book through the preferred channel", tag: "01 · BOOKING", body: "A patient can request an appointment through the clinic website, WhatsApp or a missed-call text-back. The system checks availability and captures the preferred doctor, branch and slot." },
  { icon: CheckCircle2, title: "Record consent and confirm", tag: "02 · CONSENT & CONFIRMATION", body: "The patient’s agreement to receive WhatsApp messages is recorded before messaging. A confirmation shares the appointment details and a map link to the selected branch." },
  { icon: BellRing, title: "Send appointment reminders", tag: "03 · REMINDERS", body: "Reminders go out 24 hours and 2 hours before the appointment with Confirm, Reschedule and Cancel actions. Patients with a previous no-show can receive an additional confirmation step." },
  { icon: Users, title: "Offer cancelled slots to the waitlist", tag: "04 · SLOT RECOVERY", body: "When an appointment is cancelled, the open slot is offered to eligible waitlisted patients. The first valid confirmation secures it, while the system prevents double booking." },
  { icon: RefreshCw, title: "Recover missed appointments", tag: "05 · NO-SHOW RECOVERY", body: "If a patient does not arrive, a rebooking message is sent around 30 minutes after the missed appointment, inviting them to choose another available slot." },
  { icon: Headset, title: "Answer front-desk questions", tag: "06 · CLINIC ASSISTANT", body: "The assistant answers administrative questions about opening hours, fees and preparation instructions using clinic-approved information. Questions about symptoms, diagnosis or treatment are routed directly to staff." },
  { icon: ClipboardList, title: "Prepare the doctor's daily list", tag: "07 · DOCTOR SUMMARY", body: "Each doctor receives a morning summary of that day’s appointments, including relevant scheduling details needed by the clinic team." },
  { icon: HeartPulse, title: "Follow up after the visit", tag: "08 · AFTERCARE", body: "After the appointment, the patient can receive a feedback request. A recall reminder is scheduled when their next routine check-up is due, according to clinic policy." },
  { icon: LayoutDashboard, title: "Monitor clinic performance", tag: "09 · DASHBOARD", body: "A branch-level dashboard tracks appointment show rate, cancelled slots successfully recovered and recall-to-booking conversions across locations." },
];

function ClinicWalkthrough() {
  return (
    <aside className="b2b-walkthrough relative max-h-[72vh] overflow-y-auto rounded-sm border border-[#F5DABF]/20 bg-[#25080d] text-[#F5DABF]">
      <div className="sticky top-0 z-10 border-b border-[#F5DABF]/15 bg-[#25080d]/95 px-5 pb-4 pt-5 backdrop-blur-xl sm:px-6">
        <div className="flex items-center justify-between gap-3"><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5DABF]/55">Clinic operations · appointment lifecycle</p><span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-200">Staff escalation</span></div>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">How it works</h3>
        <p className="mt-2 text-xs leading-relaxed text-[#F5DABF]/65">One appointment journey from the first booking request through reminders, the visit and recall.</p>
        <div className="mt-4 overflow-hidden rounded-sm border border-[#F5DABF]/15 bg-white/[0.035]">
          <div className="flex items-center gap-2 border-b border-[#F5DABF]/10 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5DABF]/50"><Stethoscope size={13} /> Example appointment</div>
          <div className="p-3"><p className="text-sm font-semibold">Dental cleaning · Baner branch</p><div className="mt-3 grid grid-cols-3 gap-2">{[["01","Book"],["02","Visit"],["03","Recall"]].map(([n,label]) => <div key={n} className="rounded-sm bg-[#F5DABF]/[0.07] p-2"><p className="text-[9px] text-amber-200/65">{n}</p><p className="mt-1 text-[10px] font-medium">{label}</p></div>)}</div></div>
        </div>
      </div>
      <div className="relative px-5 py-5 sm:px-6"><div className="absolute bottom-8 left-[2.05rem] top-8 w-px bg-gradient-to-b from-amber-200/70 via-[#F5DABF]/25 to-transparent sm:left-[2.3rem]" /><div className="space-y-1">{CLINIC_STEPS.map((step, i) => { const Icon = step.icon; return <motion.div key={step.tag} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.08 * i }} className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 rounded-sm px-1 py-3 transition-colors hover:bg-white/[0.035] sm:grid-cols-[2.8rem_minmax(0,1fr)]"><div className="relative z-[1] flex h-8 w-8 items-center justify-center rounded-full border border-[#F5DABF]/30 bg-[#25080d] text-amber-200 transition-all duration-300 group-hover:scale-110 group-hover:border-amber-200/80 group-hover:bg-amber-200 group-hover:text-[#25080d]"><Icon size={14} strokeWidth={1.8} /></div><div className="min-w-0 pb-2"><p className="text-[9px] font-semibold tracking-[0.16em] text-amber-200/65">{step.tag}</p><h4 className="mt-1 text-sm font-semibold text-[#F5DABF]">{step.title}</h4><p className="mt-1.5 text-xs leading-[1.7] text-[#F5DABF]/65">{step.body}</p></div></motion.div>; })}</div>
        <div className="mt-4 rounded-sm border border-amber-200/25 bg-amber-200/[0.07] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-amber-100"><ShieldCheck size={15} /> Patient safety and privacy</div><p className="mt-2 text-xs leading-relaxed text-[#F5DABF]/70">The assistant handles scheduling and clinic-approved administrative information only. Clinical questions go to staff, and WhatsApp messages are sent only with recorded consent.</p></div></div>
      <div className="border-t border-[#F5DABF]/15 px-5 py-4 sm:px-6"><p className="text-[10px] leading-relaxed text-[#F5DABF]/45">Illustrative workflow for clinics. Branch calendars, doctor availability, consent capture, waitlist rules and recall schedules are configured to the clinic. No diagnosis or treatment advice is automated.</p></div>
    </aside>
  );
}
