export const STAGE_STOPS = { about: 0 };
import { RefObject } from 'react';
export function scrollToStage(ref: RefObject<HTMLElement | null>, _progress: number) { ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function HeroZoom() {
  return <>
    <section className="hero-intro ex-hero relative">
      <div className="ex-hero-wrap">
        <div className="ex-hero-copy">
          <h1>Enquiries in.<br/><em>Follow-through, handled.</em></h1>
          <p className="ex-hero-desc">I build systems that capture enquiries, reply fast, call back and move the right conversations towards a booking. Your team stays in control.</p>
          <div className="ex-hero-links">
            <a href="#projects-section">Explore the systems <ArrowRight size={17}/></a>
            <a href="#contact-section">Talk through your process <ArrowUpRight size={17}/></a>
          </div>
          <div className="ex-hero-footnote"><b>01 / THE IDEA</b><span>Fewer missed enquiries. Clearer next steps.</span></div>
        </div>
      </div>
      <div className="ex-hero-index">ET—001 / CHENNAI, INDIA</div>
    </section>

    <section className="about-intro ex-about-intro" aria-labelledby="about-founder-heading">
      <div className="ex-about-founder">
        <div className="about-copy ex-founder-copy">
          <p className="ex-kicker">THE FOUNDER</p>
          <h2 id="about-founder-heading" className="ex-founder-heading">I’m Samhita.<br/><em>I build Edit Theory.</em></h2>
          <p className="ex-founder-lead">Founder of Edit Theory, an independent practice building enquiry, follow-up and booking systems for service businesses.</p>
          <p className="ex-founder-body">I design the workflow around how a business already works, then build and test the automation behind it. The goal is practical: respond sooner, keep follow-ups consistent and make booking easier without adding another complicated tool for the team.</p>
          <p className="ex-founder-body">Automation does not make the decisions that matter on its own. I build in clear handover points so a person can review uncertain requests, take over a conversation or pause the workflow when needed.</p>
          <p className="ex-founder-body">Edit Theory is being built independently, with a clear point of view: technology should make the work better, not make it more complicated.</p>
        </div>
        <figure className="about-portrait ex-founder-portrait">
          <div className="ex-founder-photo-frame">
            <img src="/images/sam.jpeg" alt="Samhita" />
          </div>
          <figcaption>
            <strong>Samhita Tavutu</strong>
            <span>Founder, Edit Theory</span>
          </figcaption>
        </figure>
      </div>
    </section>
  </>;
}
