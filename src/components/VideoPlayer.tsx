import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { Maximize, Pause, Play, Square, Volume2, VolumeX, X, Inbox, ScanText, Calculator, FileText, ShieldCheck, Send, Clock3, PackageCheck, ChartNoAxesCombined, GraduationCap, CalendarDays, MessageCircle, ClipboardList, Flame, UserRound, RefreshCw, LayoutDashboard, Globe2, Home, Languages, FileImage, CalendarCheck, BellRing, MapPin, Headset, Stethoscope, CheckCircle2, Clock, Users, Repeat2, HeartPulse } from 'lucide-react';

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
  const [playbackRate, setPlaybackRate] = useState(1);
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
        className="aspect-video max-h-[72vh] w-full bg-black object-contain"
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
          <button type="button" onClick={() => setMuted((m) => !m)} className={btn} aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? <VolumeX className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
          </button>
          <label className="flex h-10 items-center gap-1 rounded-sm px-1 text-xs text-[#F5DABF]/90">
            <span className="hidden sm:inline">Speed</span>
            <select value={playbackRate} onChange={(e) => {
              const rate = Number(e.target.value);
              setPlaybackRate(rate);
              if (vid.current) vid.current.playbackRate = rate;
            }} aria-label="Playback speed" className="h-9 rounded-sm border border-[#F5DABF]/25 bg-[#2a070c] px-1.5 text-xs text-[#F5DABF] outline-none">
              {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => <option key={rate} value={rate}>{rate}x</option>)}
            </select>
          </label>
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
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} workflow video`}
      className="video-modal-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-[#1c0508]/95 p-3 sm:p-8"
      onClick={onClose}
    >
      <div className="video-modal-content max-h-[92vh] w-full max-w-7xl overflow-y-auto" onClick={(e) => e.stopPropagation()}>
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
        <div className="flex flex-col gap-5">
          <div className="video-modal-player w-full"><VideoPlayer src={src} title={title} autoPlay /></div>
          {entryId === "demo-b2b-quotation" ? <B2BQuotationWalkthrough /> : entryId === "demo-study-abroad" ? <StudyAbroadWalkthrough /> : entryId === "demo-real-estate" ? <RealEstateWalkthrough /> : entryId === "demo-clinic" ? <ClinicWalkthrough /> : (
            <aside className="video-modal-details rounded-sm border border-[#F5DABF]/20 bg-[#4a0e15] p-5 sm:p-6">
              <p className="workflow-text-reveal workflow-text-delay-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5DABF]/55">Workflow overview</p>
              <h3 className="workflow-text-reveal workflow-text-delay-2 mt-3 font-display text-xl font-bold text-[#F5DABF]">{title}</h3>
              <p className="workflow-text-reveal workflow-text-delay-3 mt-3 text-sm leading-7 text-[#F5DABF]/80">{description || "This workflow connects the steps shown in the video into one organised process."}</p>
              {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="workflow-text-reveal workflow-text-delay-4 mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[#F5DABF]/50 pb-1 text-sm font-semibold text-[#F5DABF] transition hover:border-[#F5DABF] hover:text-white">View GitHub Repository <span aria-hidden="true">↗</span></a>}
            </aside>
          )}
        </div>
      </div>
    </div>,
    document.body,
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

function EditorialWalkthrough({ eyebrow, headline, intro, exampleLabel, example, stages, handoverTitle, handover, footer }: {
  eyebrow: string; headline: string; intro: string; exampleLabel: string; example: string;
  stages: { title: string; body: string }[]; handoverTitle: string; handover: string; footer: string;
}) {
  return (
    <aside className="relative max-h-[72vh] overflow-y-auto rounded-sm border border-[#F5DABF]/15 bg-[#f3eee7] text-[#302321]">
      <div className="border-b border-[#302321]/10 px-5 pb-5 pt-5 sm:px-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#806b61]">{eyebrow}</p>
        <h3 className="mt-3 max-w-sm font-display text-[26px] font-semibold leading-[1.12] tracking-tight text-[#3d2523]">{headline}</h3>
        <p className="mt-3 text-[12px] leading-[1.7] text-[#665651]">{intro}</p>
        <div className="mt-4 border-l-2 border-[#a17b55] pl-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8b7569]">{exampleLabel}</p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[#4c3933]">{example}</p>
        </div>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7569]">How the process works</p>
        <div className="divide-y divide-[#302321]/10">
          {stages.map((stage, i) => (
            <div key={stage.title} className="grid grid-cols-[30px_minmax(0,1fr)] gap-3 py-3.5 first:pt-0 last:pb-1">
              <span className="pt-0.5 font-mono text-[11px] text-[#a17b55]">{String(i + 1).padStart(2, "0")}</span>
              <div><h4 className="text-[13px] font-semibold text-[#3d2523]">{stage.title}</h4><p className="mt-1.5 text-[11px] leading-[1.7] text-[#76645d]">{stage.body}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-5 mb-5 border-t border-[#302321]/10 pt-4 sm:mx-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7569]">{handoverTitle}</p>
        <p className="mt-2 text-[11px] leading-[1.7] text-[#665651]">{handover}</p>
      </div>
      <div className="border-t border-[#302321]/10 bg-[#e9e1d7] px-5 py-3 sm:px-6"><p className="text-[9px] leading-relaxed text-[#806f66]">{footer}</p></div>
    </aside>
  );
}

function B2BQuotationWalkthrough() {
  return <EditorialWalkthrough eyebrow="B2B · Quotation workflow" headline="From buyer enquiry to an approved quote." intro="Incoming product requests are organised, priced using business rules and sent only after the owner reviews the quotation." exampleLabel="Example enquiry" example="“Need 500 pcs 1-inch SS ball valve, delivery Ahmedabad, by 15th.”" stages={B2B_STEPS.map(({ title, body }) => ({ title, body }))} handoverTitle="Owner approval" handover="AI extracts and organises the request. Pricing follows configured rules, and a person approves the quotation before it reaches the buyer." footer="Illustrative workflow. Catalogue data, pricing rules, channels and approval steps are configured for each business." />;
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
  return <EditorialWalkthrough eyebrow="Study abroad · Webinar enquiries" headline="From webinar registration to counselling." intro="A connected student journey that handles registration messages and common questions, then brings a counsellor in when a student is ready." exampleLabel="Example event" example="Study in Germany · Online webinar" stages={STUDY_ABROAD_STEPS.map(({ title, body }) => ({ title, body }))} handoverTitle="Counsellor handover" handover="The assistant uses approved consultancy information and pauses when a counsellor takes over. Unverified questions are escalated to the team." footer="Illustrative workflow. Webinar schedules, consent rules, approved answers and counsellor routing are configured for each consultancy." />;
}

function RealEstateWalkthrough() {
  const stages = [
    {
      number: "01",
      title: "A new enquiry comes in",
      detail: "A lead from the Meta form is added to the property team's lead sheet.",
    },
    {
      number: "02",
      title: "The conversation starts on WhatsApp",
      detail: "The buyer gets a reply in their language. The assistant can also work with a voice note.",
    },
    {
      number: "03",
      title: "Requirements are collected",
      detail: "The conversation captures the buyer's 3 BHK preference, ₹90 lakh budget, self-use requirement and three-month timeline.",
    },
    {
      number: "04",
      title: "Property details and a visit are arranged",
      detail: "The brochure, floor plan and price sheet are shared. Available visit slots are offered and the booking is confirmed.",
    },
  ];

  return (
    <aside className="relative max-h-[72vh] overflow-y-auto rounded-sm border border-[#F5DABF]/15 bg-[#f3eee7] text-[#302321]">
      <div className="border-b border-[#302321]/10 px-5 pb-5 pt-5 sm:px-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#806b61]">Real estate · Lead handling</p>
        <h3 className="mt-3 max-w-sm font-display text-[26px] font-semibold leading-[1.12] tracking-tight text-[#3d2523]">From first enquiry to a site visit.</h3>
        <p className="mt-3 text-[12px] leading-[1.7] text-[#665651]">A property enquiry is picked up, understood and moved towards a visit without the team having to manage every step manually.</p>
      </div>

      <div className="px-5 py-5 sm:px-6">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7569]">In this walkthrough</p>
        <div className="divide-y divide-[#302321]/10">
          {stages.map((stage) => (
            <div key={stage.number} className="grid grid-cols-[30px_minmax(0,1fr)] gap-3 py-4 first:pt-0 last:pb-1">
              <span className="pt-0.5 font-mono text-[11px] text-[#a17b55]">{stage.number}</span>
              <div>
                <h4 className="text-[13px] font-semibold text-[#3d2523]">{stage.title}</h4>
                <p className="mt-1.5 text-[11px] leading-[1.7] text-[#76645d]">{stage.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-5 mb-5 border-t border-[#302321]/10 pt-4 sm:mx-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7569]">Team handover</p>
        <p className="mt-2 text-[11px] leading-[1.7] text-[#665651]">Once the lead is qualified, the assigned agent receives the buyer's requirements and visit details to take the conversation forward.</p>
      </div>
      <div className="border-t border-[#302321]/10 bg-[#e9e1d7] px-5 py-3 sm:px-6">
        <p className="text-[9px] leading-relaxed text-[#806f66]">Illustrative demo using sample lead details. The workflow is configured around each property's process and tools.</p>
      </div>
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
  return <EditorialWalkthrough eyebrow="Clinic · Appointment workflow" headline="From booking request to patient follow-up." intro="Routine appointment communication is organised across booking, reminders and follow-up, while clinical questions remain with clinic staff." exampleLabel="Example appointment" example="Dental cleaning · Baner branch" stages={CLINIC_STEPS.map(({ title, body }) => ({ title, body }))} handoverTitle="Staff remain responsible" handover="The assistant handles scheduling and approved administrative information only. Clinical questions are routed to clinic staff, and messages are sent only with recorded consent." footer="Illustrative workflow. Branch calendars, doctor availability, consent capture and recall schedules are configured for each clinic." />;
}
