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

    <section className="about-intro ex-about-intro" aria-labelledby="about-founder-heading">
      <div className="ex-about-founder">
        <div className="about-copy ex-founder-copy">
          <p className="ex-kicker">THE PERSON BEHIND EDIT THEORY</p>
          <h2 id="about-founder-heading" className="ex-founder-heading">Built by me.<br/><em>Made for real teams.</em></h2>
          <p className="ex-founder-lead">I'm Samhita, the founder and builder behind Edit Theory.</p>
          <p className="ex-founder-body">I design and build AI-powered enquiry and booking systems, automations and digital experiences for businesses. From mapping the workflow to connecting the tools and shaping the website, I do the work myself.</p>
          <p className="ex-founder-body">My approach is practical: fast, useful responses; clear follow-through; and human control wherever a decision needs judgement. Edit Theory is an independent studio, built by one person with care for how the details work.</p>
          <div className="ex-founder-tags">
            <span>Founder &amp; independent builder</span>
            <span>n8n + AI workflows</span>
            <span>Web development</span>
          </div>
        </div>
        <figure className="about-portrait ex-founder-portrait">
          <div className="ex-founder-photo-frame">
            <img src="/images/sam.jpeg" alt="Samhita Tavutu, founder of Edit Theory" />
          </div>
          <figcaption>
            <strong>Samhita Tavutu</strong>
            <span>Founder · Edit Theory</span>
          </figcaption>
        </figure>
      </div>
    </section>
  </>;
}
