import { RefObject } from 'react';
import { ArrowRight, CalendarCheck, Check, MessageCircle, UserRound } from 'lucide-react';

export function scrollToStage(stageRef: RefObject<HTMLElement | null>, _progress: number) {
  stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const STAGE_STOPS = { about: 0 };

export default function HeroZoom() {
  return (
    <>
      <section className="hero-intro relative flex min-h-[min(900px,100svh)] items-center overflow-hidden bg-[#F5DABF] px-5 pb-16 pt-28 sm:px-10 lg:px-14">
        <div aria-hidden="true" className="hero-orbit hero-orbit-one pointer-events-none absolute -right-28 -top-36 h-[34rem] w-[34rem] rounded-full border border-[#6C151E]/[0.07]" />
        <div aria-hidden="true" className="hero-orbit hero-orbit-two pointer-events-none absolute -right-12 -top-20 h-[25rem] w-[25rem] rounded-full border border-[#6C151E]/[0.07]" />
        <div className="relative mx-auto grid w-full max-w-5xl items-center gap-14 lg:grid-cols-1 lg:gap-20">
          <div className="hero-copy max-w-2xl">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6C151E]/65">
              <span className="h-px w-8 bg-[#8c2a35]" /> Edit Theory <span className="text-[#6C151E]/35">/</span> AI Automation Studio
            </p>
            <h1 className="hero-heading max-w-[11ch] font-sans text-[clamp(3.3rem,6.6vw,6.3rem)] font-semibold leading-[.98] tracking-[-.065em] text-[#6C151E]">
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

          
      </section>

      <section className="about-intro flex min-h-[560px] items-center bg-[#0F3D3A] px-5 py-24 text-[#F5DABF] sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_320px] lg:gap-24">
          <div className="about-copy max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5DABF]/60"><span className="h-px w-8 bg-[#F5DABF]/60" /> The person behind the systems</p>
            <h2 className="about-heading font-display text-[clamp(2.8rem,6vw,5.8rem)] font-semibold leading-[.95] tracking-[-.045em]">
              Thoughtful automation. <span className="text-[#d9b99a]">Real human control.</span>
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
              <span className="mt-1 block text-sm text-[#F5DABF]/65">Founder · Edit Theory</span>
              <span className="mt-1 block text-xs text-[#F5DABF]/50">Chennai, India</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
