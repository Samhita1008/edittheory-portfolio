export const STAGE_STOPS = { about: 0 };
import { RefObject } from 'react';
export function scrollToStage(ref: RefObject<HTMLElement | null>, _progress: number) { ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function HeroZoom() {
  return <>
    <section className="hero-intro ex-hero relative">
      <div className="ex-hero-wrap">
        <div className="ex-hero-copy">
          <h1>Stop losing<br/><em>enquiries.</em></h1>
          <p className="ex-hero-desc">AI systems that reply, follow up and book customers for you, while your team stays in control.</p>
          <div className="ex-hero-links">
            <a href="#projects-section">See it work <ArrowRight size={17}/></a>
            <a href="#contact-section">Start a pilot <ArrowUpRight size={17}/></a>
          </div>
          <div className="ex-hero-footnote"><b>01 / THE IDEA</b><span>Instant replies. Steady follow-up. More bookings.</span></div>
        </div>
      </div>
      <div className="ex-hero-index">CHENNAI, INDIA</div>
    </section>

    <section className="about-intro ex-about-intro" aria-labelledby="about-founder-heading">
      <div className="ex-about-founder">
        <div className="about-copy ex-founder-copy">
          <p className="ex-kicker">ABOUT</p>
          <h2 id="about-founder-heading" className="ex-founder-heading">I’m Samhita.<br/><em>I build Edit Theory.</em></h2>
          <p className="ex-founder-lead">I turn slow replies and forgotten follow-ups into a system that runs every day.</p>
          <p className="ex-founder-body">Built around how you already work, tested before launch, and handed to a person whenever judgement is needed.</p>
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
