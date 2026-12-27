export const STAGE_STOPS = { about: 0 };
import { RefObject } from 'react';
export function scrollToStage(ref: RefObject<HTMLElement | null>, _progress: number) { ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

function AnimatedLine({ words, accent = false, startDelay = 0 }: { words: string[]; accent?: boolean; startDelay?: number }) {
  return (
    <span className={`block ${accent ? 'text-[#0F3D3A]' : ''}`}>
      {words.map((word, index) => (
        <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '-28%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.68, ease: [0.2, 0.7, 0.2, 1], delay: startDelay + index * 0.105 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function HeroZoom() {
  return <>
    <section className="hero-intro ex-hero relative">
      <div className="ex-hero-wrap">
        <div className="ex-hero-copy">
          <h1 aria-label="From first enquiry to booked appointment.">
            <AnimatedLine words={['From', 'first', 'enquiry']} />
            <AnimatedLine words={['to', 'booked', 'appointment.']} accent startDelay={0.32} />
          </h1>
          <p className="ex-hero-desc">Enquiry handling, follow-ups, bookings and AI voice call-back (pilot).</p>
          <div className="ex-hero-links">
            <a href="#projects-section">View work <ArrowRight size={17}/></a>
            <a href="#contact-section">Contact <ArrowUpRight size={17}/></a>
          </div>
          <div className="ex-hero-footnote"><b>EDIT THEORY</b><span>Samhita Tavutu</span></div>
        </div>
      </div>
      <div className="ex-hero-index">CHENNAI, INDIA</div>
    </section>

    <section className="about-intro ex-about-intro" aria-labelledby="about-founder-heading">
      <div className="ex-about-founder">
        <div className="about-copy ex-founder-copy">
          <p className="ex-kicker">ABOUT</p>
          <h2 id="about-founder-heading" className="ex-founder-heading">I’m Samhita.<br/><em>I build Edit Theory.</em></h2>
          <p className="ex-founder-lead">I design thoughtful automations for healthcare, wellness, education and real estate businesses, which include enquiry replies, follow-ups, AI voice calling, answering and call-backs (pilot), calendar booking and many other options.</p>
          <p className="ex-founder-body">If your business has different requirements, I would be glad to understand them and build around them.</p>
        </div>
        <figure className="about-portrait ex-founder-portrait">
          <div className="ex-founder-photo-frame">
            <img src="/images/sam.jpeg" alt="Samhita" />
          </div>
          <figcaption>
            <strong>Samhita Tavutu</strong>
          </figcaption>
        </figure>
      </div>
    </section>
  </>;
}
