export const STAGE_STOPS = { about: 0 };
import { RefObject } from 'react';
export function scrollToStage(ref: RefObject<HTMLElement | null>, _progress: number) { ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function HeroZoom() {
  return <>
    <section className="hero-intro ex-hero relative">
      <div className="ex-hero-wrap">
        <div className="ex-hero-copy">
          <p className="ex-kicker">EDIT THEORY / ENQUIRY SYSTEMS</p>
          <h1>Enquiries in.<br/><em>Follow-through, handled.</em></h1>
          <p className="ex-hero-desc">I build systems that capture enquiries, reply fast and move the right conversations towards a booking. Your team stays in control.</p>
          <div className="ex-hero-links">
            <a href="#projects-section">Explore the systems <ArrowRight size={17}/></a>
            <a href="#contact-section">Talk through your process <ArrowUpRight size={17}/></a>
          </div>
          <div className="ex-hero-footnote"><b>01 / THE IDEA</b><span>Fewer missed enquiries. Clearer next steps.</span></div>
        </div>
      </div>
      <div className="ex-hero-index">ET—001 / CHENNAI, INDIA</div>
    </section>
    <section className="about-intro ex-about-intro">
      <div className="ex-about-inner">
        <p className="ex-kicker">THE EDIT THEORY APPROACH</p>
        <h2>Less admin.<br/><em>More control.</em></h2>
        <p>Enquiries, replies, follow-ups and bookings in one connected workflow. Your rules. Your team. Clear handovers when judgement matters.</p>
        <div className="ex-about-points">
          <span><span aria-hidden="true">✓</span> Business-approved answers</span>
          <span><span aria-hidden="true">✓</span> Human handover when needed</span>
          <span><span aria-hidden="true">✓</span> Follow-ups with clear rules</span>
        </div>
      </div>
    </section>
  </>;
}
