import { RefObject, useEffect, useRef, useState } from 'react';
import { MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CalendarCheck, CheckCircle2, MessageCircle, Workflow } from 'lucide-react';

const INK = '#6C151E';
const PAPER = '#F5DABF';

export function scrollToStage(stageRef: RefObject<HTMLElement | null>, progress: number) {
  const el = stageRef.current;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + progress * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
}

export const STAGE_STOPS = { about: 0.96 };

function Pan({ progress, children }: { progress: MotionValue<number>; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState(0);

  useEffect(() => {
    const measure = () => ref.current && setOver(Math.max(0, ref.current.scrollHeight - window.innerHeight));
    measure();
    const id = window.setTimeout(measure, 300);
    window.addEventListener('resize', measure);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const y = useTransform(progress, [0, 1], [0, -over]);
  return <motion.div ref={ref} style={{ y }}>{children}</motion.div>;
}

function FlowCard({ number, title, detail, icon: Icon }: {
  number: string;
  title: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="group flex items-center gap-4 rounded-sm border border-[#6C151E]/15 bg-[#fffaf2]/75 px-4 py-3.5 shadow-[0_12px_35px_-28px_rgba(55,15,18,.45)] transition duration-300 hover:-translate-y-0.5 hover:border-[#6C151E]/35 hover:bg-white">
      <span className="font-mono text-[11px] text-[#8c2a35]/65">{number}</span>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#6C151E]/[0.07] text-[#6C151E]">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-semibold leading-tight text-[#6C151E]">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-[#6C151E]/65">{detail}</span>
      </span>
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F3D3A]/65" strokeWidth={1.7} />
    </div>
  );
}

export default function HeroZoom({ stageRef }: { stageRef: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start start', 'end end'] });

  return (
    <div className="sticky top-0 overflow-hidden bg-[#F5DABF]" style={{ height: '100dvh' }}>
      <Pan progress={scrollYProgress}>
        <section className="relative flex min-h-[100dvh] items-center overflow-hidden px-5 pb-12 pt-24 sm:px-10 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 h-[34rem] w-[34rem] rounded-full border border-[#6C151E]/[0.07]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-[25rem] w-[25rem] rounded-full border border-[#6C151E]/[0.07]" />
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
            <div className="max-w-2xl">
              <p className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6C151E]/65">
                <span className="h-px w-8 bg-[#8c2a35]" /> Edit Theory <span className="text-[#6C151E]/35">/</span> AI Automation Studio
              </p>
              <h1 className="font-display text-[clamp(3.2rem,7.2vw,6.8rem)] font-semibold leading-[.91] tracking-[-.055em] text-[#6C151E]">
                Turn more enquiries into <span className="italic text-[#0F3D3A]">booked customers.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-[1.8] text-[#6C151E]/75 sm:text-lg">
                Practical AI automations for service businesses. Connect first replies, lead qualification, follow-ups and bookings in one clear workflow, with your team in control.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects-section" className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#6C151E] px-6 text-sm font-semibold text-[#F5DABF] transition hover:bg-[#0F3D3A]">
                  Explore the work <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#contact-section" className="inline-flex min-h-12 items-center rounded-sm border border-[#6C151E]/30 px-6 text-sm font-semibold text-[#6C151E] transition hover:border-[#6C151E] hover:bg-white/40">
                  Discuss a workflow
                </a>
              </div>
              <p className="mt-8 text-xs tracking-wide text-[#6C151E]/55">Designed around your process. Built to keep people in control.</p>
            </div>

            <div className="relative mx-auto w-full max-w-[550px] lg:ml-auto">
              <div className="mb-4 flex items-center justify-between border-b border-[#6C151E]/15 pb-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6C151E]/60">A connected workflow</span>
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.13em] text-[#0F3D3A]"><span className="h-1.5 w-1.5 rounded-full bg-[#0F3D3A]" /> Human-guided</span>
              </div>
              <div className="relative space-y-3">
                <FlowCard number="01" title="New enquiry" detail="WhatsApp · Website · Social" icon={MessageCircle} />
                <div className="ml-9 h-4 border-l border-dashed border-[#6C151E]/35" />
                <FlowCard number="02" title="Understand the request" detail="Collect details. Use approved business information." icon={Workflow} />
                <div className="ml-9 h-4 border-l border-dashed border-[#6C151E]/35" />
                <FlowCard number="03" title="Follow up thoughtfully" detail="Keep the conversation moving at the right time." icon={ArrowRight} />
                <div className="ml-9 h-4 border-l border-dashed border-[#6C151E]/35" />
                <FlowCard number="04" title="Move to a booking" detail="Confirm the next step or hand it to your team." icon={CalendarCheck} />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#6C151E]/15 pt-4 text-[10px] uppercase tracking-[0.14em] text-[#6C151E]/55">
                <span>One joined-up process</span><span>n8n · LLMs · Integrations</span>
              </div>
            </div>
          </div>
          <div className="absolute bottom-5 left-5 hidden items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#6C151E]/45 sm:flex">
            <span className="h-px w-7 bg-[#6C151E]/35" /> Scroll to explore
          </div>
        </section>

        <section className="flex min-h-[100dvh] items-center bg-[#0F3D3A] px-5 py-24 text-[#F5DABF] sm:px-10 lg:px-14">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_320px] lg:gap-24">
            <div className="max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5DABF]/60"><span className="h-px w-8 bg-[#F5DABF]/60" /> The person behind the systems</p>
              <h2 className="font-display text-[clamp(2.8rem,6vw,5.8rem)] font-semibold leading-[.95] tracking-[-.045em]">
                Thoughtful automation. <span className="italic text-[#d9b99a]">Real human control.</span>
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
            <figure className="mx-auto w-full max-w-[260px] text-center lg:mx-0">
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
      </Pan>
    </div>
  );
}
