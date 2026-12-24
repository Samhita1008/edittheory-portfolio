import { RefObject, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function scrollToStage(stageRef: RefObject<HTMLElement | null>, _progress: number) {
  stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const STAGE_STOPS = { about: 0 };

const JOURNEY = [
  { number: '01', title: 'New enquiry', note: 'Captured and organised', className: 'hero-stage-one' },
  { number: '02', title: 'First response', note: 'Answered and qualified', className: 'hero-stage-two' },
  { number: '03', title: 'Booked customer', note: 'Confirmed for your team', className: 'hero-stage-three' },
];

export default function HeroZoom() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ['start start', 'end end'] });
  const inkProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={journeyRef} className="et-ink-journey relative">
      <svg className="et-liquid-ink-route" viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="et-ink-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6C151E" stopOpacity="0.12" />
            <stop offset="38%" stopColor="#6C151E" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#6C151E" stopOpacity="0.92" />
          </linearGradient>
          <filter id="et-ink-soft-edge" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <motion.path
          className="et-liquid-ink-halo"
          d="M 720 105 C 855 55 930 170 875 285 C 825 390 690 420 565 455 C 425 495 315 555 310 685 C 305 805 425 850 560 895 C 700 945 765 1035 690 1145 C 630 1235 480 1285 390 1400"
          style={{ pathLength: inkProgress }}
        />
        <motion.path
          className="et-liquid-ink-core"
          d="M 720 105 C 855 55 930 170 875 285 C 825 390 690 420 565 455 C 425 495 315 555 310 685 C 305 805 425 850 560 895 C 700 945 765 1035 690 1145 C 630 1235 480 1285 390 1400"
          style={{ pathLength: inkProgress }}
        />
      </svg>
      <section className="hero-intro relative flex min-h-[min(900px,100svh)] items-center overflow-hidden bg-[#F5DABF] px-5 pb-16 pt-28 sm:px-10 lg:px-14">
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,.98fr)] lg:gap-10 xl:gap-16">
          <div className="hero-copy relative z-10 max-w-2xl">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6C151E]/65">
              <span className="h-px w-8 bg-[#8c2a35]" /> Edit Theory <span className="text-[#6C151E]/35">/</span> AI Automation Studio
            </p>
            <h1 className="hero-heading max-w-[12ch] text-[clamp(3.4rem,6.4vw,6.5rem)] font-semibold leading-[.98] tracking-[-.045em] text-[#6C151E]">
              Turn more enquiries into <span className="text-[#0F3D3A]">booked customers.</span>
            </h1>
            <p className="hero-description mt-7 max-w-xl text-base leading-[1.8] text-[#6C151E]/75 sm:text-lg">
              Practical AI automations for service businesses. Connect first replies, lead qualification, follow-ups and bookings in one clear workflow, with your team in control.
            </p>
            <div className="hero-actions mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects-section" className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#6C151E] px-6 text-sm font-semibold text-[#F5DABF] transition-colors hover:bg-[#0F3D3A]">
                Explore the work <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact-section" className="inline-flex min-h-12 items-center rounded-sm border border-[#6C151E]/30 px-6 text-sm font-semibold text-[#6C151E] transition-colors hover:border-[#6C151E] hover:bg-white/40">
                Discuss a workflow
              </a>
            </div>
            <p className="mt-8 text-xs tracking-wide text-[#6C151E]/55">Designed around your process. Built to keep people in control.</p>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-[620px]" aria-label="An enquiry moves through three stages: new enquiry, first response and booked customer.">
            <div className="hero-visual-canvas relative mt-0 aspect-[1.08/1] overflow-hidden">
              <div className="hero-visual-ghost" aria-hidden="true">03</div>
              <svg className="hero-journey-path absolute inset-0 h-full w-full" viewBox="0 0 600 520" fill="none" aria-hidden="true">
                <path className="hero-path-base" d="M92 90 C220 55 370 95 420 205 C470 315 350 390 220 405 C130 416 100 350 150 300" />
                <path className="hero-path-draw" d="M92 90 C220 55 370 95 420 205 C470 315 350 390 220 405 C130 416 100 350 150 300" />
                <circle cx="92" cy="90" r="34" stroke="#0F3D3A" strokeOpacity=".16" />
                <circle cx="420" cy="205" r="34" stroke="#0F3D3A" strokeOpacity=".16" />
                <circle cx="220" cy="405" r="34" stroke="#0F3D3A" strokeOpacity=".16" />
              </svg>
              {JOURNEY.map((stage) => (
                <div key={stage.number} className={`hero-journey-stage ${stage.className}`}>
                  <span className="hero-stage-number">{stage.number}</span>
                  <span className="hero-stage-copy"><strong>{stage.title}</strong><small>{stage.note}</small></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-intro flex min-h-[560px] items-center bg-[#0F3D3A] px-5 py-24 text-[#F5DABF] sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_320px] lg:gap-24">
          <div className="about-copy max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5DABF]/60"><span className="h-px w-8 bg-[#F5DABF]/60" /> The person behind the systems</p>
            <h2 className="about-heading font-newsreader text-[clamp(3rem,6.2vw,6rem)] font-medium leading-[.94] tracking-[-.04em] text-[#6C151E]">
              Systems that move work forward. <span className="about-heading-accent italic text-[#0F3D3A]">People stay in charge.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-[1.85] text-[#F5DABF]/80 sm:text-lg">
              I’m Samhita, an independent AI automation engineer based in Chennai. I design systems that take repetitive enquiry work off a team’s plate, without taking important decisions away from people.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-[#F5DABF]/65">
              That means clear workflows, business-approved information, sensible escalation and a person stepping in whenever judgement matters.
            </p>
            <div className="mt-8 flex flex-wrap gap-2 text-xs text-[#F5DABF]/85">
              {['Independent studio', 'n8n & LLM workflows', 'Human approval by design'].map((item) => (
                <span key={item} className="border border-[#F5DABF]/25 px-3 py-2">{item}</span>
              ))}
            </div>
          </div>
          <figure className="about-portrait mx-auto w-full max-w-[260px] text-center lg:mx-0">
            <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-sm border border-[#F5DABF]/25 p-2">
              <img src="/images/sam.jpeg" alt="Samhita Tavutu" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-5">
              <span className="block font-display text-2xl font-semibold">Samhita Tavutu</span>
              <span className="mt-1 block text-xs text-[#F5DABF]/50">Chennai, India</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
