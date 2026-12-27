import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useInView, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown, ExternalLink, FileText, Github, Instagram, Linkedin, Lock, Mail, Send } from 'lucide-react';
import { CLIENT_TIERS, PROJECTS } from './data';
import { BUILDS, DEMOS, getVideoUrl } from './showcase';
import { Project, ShowcaseEntry } from './types';
import { ShowcaseDetail, ShowcaseSection } from './components/Showcase';
import { VideoModal } from './components/VideoPlayer';
import { ImageViewer, ViewerImage } from './components/ImageViewer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import LineField from './components/LineField';
import HeroZoom, { STAGE_STOPS, scrollToStage } from './components/HeroZoom';

const LOGO = '/images/Edit Theory.png';

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Headline that rises out of a mask when it enters the screen. */
function RevealLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  return (
    <span ref={ref} className="block overflow-hidden pb-[0.14em]">
      <motion.span className="block" initial={{ y: '108%' }} animate={{ y: seen ? 0 : '108%' }} transition={{ duration: 0.95, ease: EASE }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Quiet fade-and-lift for blocks, staggered by `i`. */
function Rise({ children, i = 0, className = '' }: { children: React.ReactNode; i?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
    >
      {children}
    </motion.div>
  );
}

function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#F5DABF]" style={{ scaleX }} />;
}

/** A gentle whole-page parallax response to desktop pointer movement. */
function ScreenParallax() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const page = document.querySelector<HTMLElement>('.et-page');
    if (!page || !finePointer || reduceMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    const move = (event: PointerEvent) => {
      targetX = ((event.clientX / window.innerWidth) - 0.5) * 2;
      targetY = ((event.clientY / window.innerHeight) - 0.5) * 2;
    };
    const reset = () => { targetX = 0; targetY = 0; };
    const animate = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      page.style.setProperty('--pointer-shift-x', `${(currentX * -18).toFixed(2)}px`);
      page.style.setProperty('--pointer-shift-y', `${(currentY * -14).toFixed(2)}px`);
      page.style.setProperty('--atmosphere-shift-x', `${(currentX * 24).toFixed(2)}px`);
      page.style.setProperty('--atmosphere-shift-y', `${(currentY * 19).toFixed(2)}px`);
      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', reset);
    frame = window.requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', reset);
      window.cancelAnimationFrame(frame);
      page.style.removeProperty('--pointer-shift-x');
      page.style.removeProperty('--pointer-shift-y');
      page.style.removeProperty('--atmosphere-shift-x');
      page.style.removeProperty('--atmosphere-shift-y');
    };
  }, []);

  return null;
}

/** The end-of-page wordmark that slides sideways as you reach the bottom. */
function GiantName() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['12%', '-18%']);
  return (
    <div ref={ref} className="giant-name overflow-hidden pb-4">
      <motion.div style={{ x }} className="whitespace-nowrap font-anton text-[clamp(80px,24vw,360px)] uppercase leading-[0.9] text-[#F5DABF]" aria-label="Edit Theory">
        Edit Theory
      </motion.div>
    </div>
  );
}


const BUILD_ITEMS = [
  ['Enquiry handling:', 'Every new lead gets a fast first reply.'],
  ['Automatic follow-up:', 'Quiet leads get a polite nudge.'],
  ['Appointment booking:', 'Times offered, bookings logged.'],
  ['AI voice call-back (pilot):', 'Calls new enquiries, talks in a natural, human-like voice and books the visit.'],
];
const HELP_ITEMS = [
  ['Healthcare & Clinical Practices:', 'Patient enquiries, appointment coordination, reminders and rescheduling.'],
  ['Beauty & Personal Care:', 'Service discovery, consultation requests and appointment conversion.'],
  ['Education & Professional Training:', 'Programme enquiries, course guidance and counselling-session bookings.'],
];

function BuildSection() {
  return (
    <section id="build-section" className="relative overflow-hidden bg-[#6C151E] px-4 py-24 text-[#F5DABF] sm:px-8 backdrop-blur-md">
      <div className="relative mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-display text-[clamp(2rem,4.6vw,3.8rem)] font-bold leading-[1.03] tracking-tight"><RevealLine>What I do.</RevealLine></h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F5DABF]/80">
          Workflows built around how a business already works.
        </p>
        <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-3">
          {[
            { h: 'What I Build', p: 'Core workflows.', items: BUILD_ITEMS },
            { h: 'Industry Applications', p: 'Operational workflows shaped around each sector.', items: HELP_ITEMS },
          ].map((col, ci) => (
            <Rise key={col.h} i={ci} className="border-t-2 border-[#F5DABF] pt-5">
            <div>
              <h3 className="font-display text-2xl font-bold">{col.h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5DABF]/75">{col.p}</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed">
                {col.items.map(([a, b]) => (
                  <li key={a}>
                    <strong className="font-semibold">{a}</strong> {b}
                  </li>
                ))}
              </ul>
            </div>
            </Rise>
          ))}
          <Rise i={2} className="border-t-2 border-[#F5DABF] pt-5">
          <div>
            <h3 className="font-display text-2xl font-bold">Additional Solutions</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed">Specialised systems for focused business needs.</p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#F5DABF]/85">
              <li><strong className="font-semibold">Prospect Intelligence:</strong> structured lead research, discovery and qualification.</li>
              <li><strong className="font-semibold">Content Distribution Workflows:</strong> adapt long-form content into platform-ready assets.</li>
              <li><strong className="font-semibold">D2C Operations:</strong> practical automations for customer-facing workflows and lean teams.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact-section" className="rounded-sm bg-[#F5DABF] px-5 py-2.5 text-sm font-semibold text-[#0F3D3A] transition hover:bg-[#8c2a35]">
                Get in touch
              </a>
            </div>
          </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}


const FAQS = [
  {
    question: 'What does it handle?',
    answer: 'First replies, follow-ups, bookings and, in pilot, AI voice calls, using information you approve. Your team can step in anytime.',
  },
  {
    question: 'Can it call my enquiries?',
    answer: 'Yes, as an add-on in pilot. It calls people who have enquired, talks in a natural, human-like voice and books the visit. It says it is an AI if asked. Calling charges are paid to the provider, and live calls start only after telecom requirements are completed.',
  },
  {
    question: 'Does it work with WhatsApp?',
    answer: 'Yes, through an approved WhatsApp Business provider. Eligibility, number setup, templates and provider costs are checked first.',
  },
  {
    question: 'How does a pilot work?',
    answer: 'We map one enquiry flow, build it, test it on sample data, then launch. You approve scope and cost first.',
  },
  {
    question: 'Who owns the accounts and data?',
    answer: 'You do, wherever possible. Only the data the workflow needs is collected. Third-party charges are agreed upfront.',
  },
  {
    question: 'What if the AI is unsure?',
    answer: 'It hands the conversation to your team instead of guessing.',
  },
];


export default function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [selectedEntry, setSelectedEntry] = useState<ShowcaseEntry | null>(null);
  const [videoEntry, setVideoEntry] = useState<ShowcaseEntry | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImages, setViewerImages] = useState<ViewerImage[]>([]);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [contactName, setContactName] = useState('');
  const [contactFormBrand, setContactFormBrand] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      [
        'section:not(#process-section) :is(h1, h2, h3, h4, p, li, article, figure, img, video, blockquote, dl, button, input, textarea, select)',
        'section:not(#process-section) a',
        '.service-band',
        'footer > div',
        'footer a',
      ].join(', '),
    )).filter((el) => !el.closest('#about-section'));
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('scroll-text-visible'));
      return;
    }

    const observers: IntersectionObserver[] = [];

    const sections = Array.from(document.querySelectorAll<HTMLElement>(
      'section:not(.hero-intro):not(#process-section)',
    ));
    sections.forEach((section) => {
      section.classList.add('section-scroll-reveal');
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('section-scroll-visible');
          observer.unobserve(section);
        }
      }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
      observer.observe(section);
      observers.push(observer);
    });

    targets.forEach((el, index) => {
      el.classList.add('scroll-text-reveal');
      el.style.setProperty('--scroll-reveal-delay', `${Math.min(index % 4, 3) * 65}ms`);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('scroll-text-visible');
          observer.unobserve(el);
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    const route = () => {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('project') || params.get('id') || (window.location.hash ? window.location.hash.replace('#', '') : null);
      if (!q) return;
      const alias: Record<string, string> = {
        concierge: '6', 'project-concierge': '6', restaurant: '4', 'restaurant-outreach': '4', 'project-restaurant-outreach': '4',
        glossier: '1', 'project-glossier': '1', dew: '2', 'dew-co': '2', 'project-dew-co': '2', lead: '3', 'lead-discovery': '3',
        'project-lead-discovery': '3', email: '5', 'email-summary': '5', 'project-email-summary': '5',
      };
      const n = alias[q] || q;
      const found = PROJECTS.find((p) => p.id === q || String(p.agentNumber) === n || p.id === n);
      if (found) setSelectedProject(found);
    };
    route();
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);

  const openLightbox = (images: string[], title: string, startIndex = 0) => {
    setViewerImages(
      images.map((img, i) => ({
        url: img,
        title: `${title} · Telemetry Review`,
        caption: `Visual architecture & system execution logs (${i + 1} of ${images.length})`,
      })),
    );
    setViewerIndex(startIndex);
    setViewerOpen(true);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      const subject = encodeURIComponent(`Edit Theory AI Systems Audit Request - ${contactFormBrand}`);
      const body = encodeURIComponent(
        `Hi Samhita,\n\nI'm ${contactName || 'Founder'} from ${contactFormBrand || 'my brand'}.\n\nHere is what I'm looking to automate: ${contactMessage || 'AI systems and marketing outreach workflows.'}\n\nLet's keep driving growth.`,
      );
      window.location.href = `mailto:samhitatavutu@gmail.com?subject=${subject}&body=${body}`;
    }, 800);
  };

  const navLink = 'whitespace-nowrap rounded-sm px-3 py-1.5 text-sm text-[#F5DABF]/80 transition hover:text-[#F5DABF]';

  return (
    <MotionConfig reducedMotion="user">
    <div className="et-page min-h-screen bg-[#F5DABF] font-sans text-[#6C151E]">
      <div className="et-global-atmosphere" aria-hidden="true"><LineField tone="light" density={1.15} /></div>
      <ScrollBar />
      <ScreenParallax />
      {/* NAV */}
      <nav className="fixed inset-x-0 top-0 z-50 mix-blend-normal">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <a href="#" className="nav-brand flex items-center gap-2.5 rounded-sm py-1 pl-1 pr-4" aria-label="Edit Theory, home">
            <img src={LOGO} alt="" className="h-8 w-8 rounded-sm object-cover" />
            <span className="whitespace-nowrap font-display text-sm font-bold leading-none">Edit Theory</span>
            <span className="hidden text-xs text-[#F5DABF]/60 sm:inline">AI Automation Systems</span>
          </a>
          <div className="nav-links flex items-center gap-1 rounded-sm px-2 py-1">
            <button type="button" className={`${navLink} hidden sm:block`} onClick={() => scrollToStage(stageRef, STAGE_STOPS.about)}>
              About
            </button>
            <a href="#demos-section" className={navLink}>Demos</a>
            <a href="#projects-section" className={navLink}>Projects</a>
            <a href="#contact-section" className="nav-cta whitespace-nowrap rounded-sm px-4 py-1.5 text-sm font-bold transition">
              Get In Touch
            </a>
          </div>
        </div>
      </nav>

      <div id="about-section" ref={stageRef} className="relative">
        <HeroZoom />
      </div>

      <BuildSection />

      {/* DEMOS */}
      <ShowcaseSection
        id="demos-section"
        eyebrow="By business type"
        heading="Demos"
        intro="Workflow walkthroughs."
        entries={DEMOS}
        onOpen={setSelectedEntry}
        onWatch={(e) => setVideoEntry(e)}
      />

      {/* PROJECTS */}
      <ShowcaseSection
        id="projects-section"
        eyebrow="Larger builds"
        heading="Projects"
        intro="Independent builds."
        entries={BUILDS}
        onOpen={setSelectedEntry}
        onWatch={(e) => setVideoEntry(e)}
      >
          <div className="workflow-notes-card mt-12 rounded-2xl border p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  <Github className="h-4 w-4" aria-hidden="true" /> Repository: Samhita1008 / edit-theory-agents. 9 builds with engineering notes
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Under the hood</h3>
                <p className="text-sm leading-relaxed sm:text-base">
                  See how each system is built.
                </p>
              </div>
              <a
                href="https://github.com/Samhita1008/edit-theory-agents"
                target="_blank"
                rel="noopener noreferrer"
                className="workflow-notes-link inline-flex shrink-0 items-center gap-2 rounded-sm px-6 py-3 text-sm font-bold transition"
              >
                <Github className="h-4 w-4" aria-hidden="true" /> View on GitHub <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
      </ShowcaseSection>

      {/* PRICING */}
      <section id="pricing-section" className="relative overflow-hidden bg-[#6C151E] px-4 py-24 text-[#6C151E] sm:px-8 backdrop-blur-md">
        <div className="relative mx-auto max-w-6xl">
          <p className="text-base text-[#8c2a35]">WORKING TOGETHER</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.6vw,3.8rem)] font-bold leading-[1.02] tracking-tight"><RevealLine>How a pilot works.</RevealLine></h2>
          <p className="mt-4 max-w-2xl text-base text-[#6C151E]/75">
            One workflow, built and tested on sample data. Scope and cost are agreed first.
          </p>
          <div className="pilot-summary-card mt-10 max-w-xl rounded-sm border border-[#6C151E]/20 p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8c2a35]">Enquiry-to-booking pilot</p>
            <h3 className="mt-2 font-display text-2xl font-bold">Typical scope</h3>
            <ul className="mt-5 space-y-3 border-t border-[#6C151E]/15 pt-5 text-sm leading-relaxed">
              <li>✓ Instant first replies</li>
              <li>✓ Automatic follow-ups</li>
              <li>✓ AI voice call-back (pilot add-on): calls, talks and books</li>
              <li>✓ Appointment booking</li>
              <li>✓ Tested, then handed to your team</li>
            </ul>
            <a href="#contact-section" className="mt-7 inline-flex rounded-sm bg-[#6C151E] px-6 py-3 text-sm font-bold text-[#F5DABF] transition hover:bg-[#8c2a35]">Discuss a project</a>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              ['When something fails', 'If the assistant is unsure or a customer is upset, the conversation goes to your team. Failure cases, including a service being down, are planned and tested before launch.'],
              ['Your data', 'Customer data stays in accounts your business controls wherever possible. We agree what is collected, where it goes and who can see it.'],
              ['How I work with you', 'Clear updates, prompt replies and a realistic timeline, agreed before work starts.'],
            ].map(([title, text]) => (
              <div key={title} className="border-t-2 border-[#6C151E] pt-5">
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq-section" className="relative overflow-hidden bg-[#6C151E] px-4 py-24 sm:px-8 backdrop-blur-md">
        <div className="relative mx-auto max-w-3xl">
          <p className="text-base text-[#F5DABF]">THE DETAILS</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-tight"><RevealLine>Common questions.</RevealLine></h2>
          <p className="mt-4 text-base text-[#F5DABF]/75">
            About working together.
          </p>

          <div className="mt-10 divide-y divide-[#F5DABF]/20 border-y border-[#F5DABF]/20">
            {FAQS.map((faq, i) => {
              const open = activeFaq === i;
              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-${i}`}
                      onClick={() => setActiveFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-bold transition hover:text-[#F5DABF]"
                    >
                      {faq.question}
                      <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open ? 'rotate-180 text-[#F5DABF]' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-base leading-relaxed text-[#F5DABF]/80">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="faq-booking-cta mt-10 flex flex-col items-start justify-between gap-4 rounded-sm bg-[#8c2a35] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold">Have a project in mind?</h3>
              <p className="mt-1 text-sm text-[#F5DABF]/80">
                I would be glad to hear about it.
              </p>
            </div>
            <a href="#contact-section" className="shrink-0 rounded-sm bg-[#F5DABF] px-6 py-3 text-sm font-bold text-[#6C151E] transition hover:bg-[#fbe9d6]">
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact-section" className="relative overflow-hidden bg-[#6C151E] px-4 py-24 text-[#F5DABF] sm:px-8 backdrop-blur-md">
        <div className="relative mx-auto max-w-6xl">
          <p className="text-base">GET IN TOUCH</p>
          <h2 className="mt-2 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[0.95] tracking-tight"><RevealLine>Say hello.</RevealLine></h2>
          <p className="mt-5 max-w-xl text-lg">
            For projects, questions or collaboration.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-12">
            <div className="space-y-3 md:col-span-4">
              {[
                { href: 'mailto:samhitatavutu@gmail.com', icon: Mail, label: 'Primary Email', value: 'samhitatavutu@gmail.com' },
                { href: 'https://github.com/Samhita1008/', icon: Github, label: 'GitHub Profile', value: '@Samhita1008 →' },
                { href: 'https://www.linkedin.com/in/samhita-tavutu-b17b2a37b/', icon: Linkedin, label: 'LinkedIn Profile', value: 'Samhita Tavutu →' },
                { href: 'https://www.instagram.com/fr_samhitaaa/', icon: Instagram, label: 'Instagram Handle', value: '@fr_samhitaaa' },
              ].map(({ href, icon: Icon, label, value }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-sm bg-[#F5DABF] p-4 text-[#0F3D3A] transition hover:bg-[#7c1f29]"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#0F3D3A]" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-xs text-[#0F3D3A]/60">{label}</span>
                    <span className="block truncate text-sm font-semibold">{value}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="et-contact-glass rounded-2xl border border-white/45 bg-white/25 p-6 shadow-[0_18px_55px_-28px_rgba(108,21,30,.22)] backdrop-blur-2xl sm:p-8 md:col-span-8 lg:col-span-6">
              {formSubmitted ? (
                <div className="py-10 text-center">
                  <h3 className="font-display text-xl font-bold">Opening Mail Client...</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm text-[#F5DABF]/75">
                    Your default mail app will open with your details filled in. If nothing happens, email samhitatavutu@gmail.com directly.
                  </p>
                  <button type="button" onClick={() => setFormSubmitted(false)} className="mt-4 text-sm font-semibold underline">
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium">
                      Your Name
                      <input
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="mt-1 w-full rounded-sm border border-[#F5DABF]/25 bg-white px-3 py-2.5 text-sm"
                      />
                    </label>
                    <label className="block text-sm font-medium">
                      Your Brand Name
                      <input
                        value={contactFormBrand}
                        onChange={(e) => setContactFormBrand(e.target.value)}
                        placeholder="e.g. Smile Dental Clinic"
                        className="mt-1 w-full rounded-sm border border-[#F5DABF]/25 bg-white px-3 py-2.5 text-sm"
                      />
                    </label>
                  </div>
                  <label className="block text-sm font-medium">
                    Message
                    <textarea
                      required
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell me about your project"
                      className="mt-1 w-full resize-none rounded-sm border border-[#F5DABF]/25 bg-white px-3 py-2.5 text-sm"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#F5DABF] px-6 py-3 text-sm font-bold text-[#0F3D3A] transition hover:bg-[#8c2a35]"
                  >
                    Send Me a Message <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="overflow-hidden px-4 pb-8 pt-20 sm:px-8">
        <GiantName />
        <div className="mt-6" />
        <div className="footer-meta mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
          <span>© 2025 - 2026. Enquiry, Follow-up &amp; Booking Systems for Local Businesses.</span>
          <div className="flex items-center gap-5">
            <a href="#about-section" className="hover:text-[#F5DABF]">About</a>
            <a href="#demos-section" className="hover:text-[#F5DABF]">Demos</a>
            <a href="#projects-section" className="hover:text-[#F5DABF]">Projects</a>
            <a href="#contact-section" className="hover:text-[#F5DABF]">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/fr_samhitaaa/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#F5DABF]"><Instagram className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/in/samhita-tavutu-b17b2a37b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#F5DABF]"><Linkedin className="h-4 w-4" /></a>
            <a href="https://github.com/Samhita1008/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[#F5DABF]"><Github className="h-4 w-4" /></a>
            <a href="mailto:samhitatavutu@gmail.com" aria-label="Email" className="hover:text-[#F5DABF]"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>

      <ShowcaseDetail
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
        onWatch={(e) => setVideoEntry(e)}
        onOpenLegacy={(id) => {
          const found = PROJECTS.find((p) => p.id === id);
          if (found) setSelectedProject(found);
        }}
      />
      <VideoModal src={videoEntry ? getVideoUrl(videoEntry.id) : null} title={videoEntry?.title ?? '' } description={videoEntry?.oneLiner} githubUrl={videoEntry?.githubUrl} entryId={videoEntry?.id} onClose={() => setVideoEntry(null)} />
      <ProjectDetailModal
        project={selectedProject}
        allProjects={PROJECTS}
        isOpen={!!selectedProject}
        theme="dark"
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
        onOpenLightbox={openLightbox}
      />
      <ImageViewer
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        images={viewerImages}
        currentIndex={viewerIndex}
        onNavigate={setViewerIndex}
      />
    </div>
    </MotionConfig>
  );
}
