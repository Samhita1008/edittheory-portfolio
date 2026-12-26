export const STAGE_STOPS = { about: 0 };
import { RefObject } from 'react';
export function scrollToStage(ref: RefObject<HTMLElement | null>, _progress: number) { ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function HeroZoom() {
  return <>
    <section className="hero-intro ex-hero relative">
      <div className="ex-hero-wrap">
        <div className="ex-hero-copy">
          <h1>AI automation<br/><em>for service businesses.</em></h1>
          <p className="ex-hero-desc">Selected work in enquiry handling, follow-ups and bookings.</p>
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
          <h2 id="about-founder-heading" className="ex-founder-heading">I’m Samhita.<br/><em>I automate the follow-up.</em></h2>
          <p className="ex-founder-lead">I run Edit Theory from Chennai, building AI workflows that reply to enquiries, follow up and book appointments.</p>
          <p className="ex-founder-body">I test each workflow before it goes live and keep a person in charge of the decisions that matter.</p>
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
