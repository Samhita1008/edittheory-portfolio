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
          <p className="ex-kicker">THE FOUNDER</p>
          <h2 id="about-founder-heading" className="ex-founder-heading">I’m Samhita.<br/><em>I build Edit Theory.</em></h2>
          <p className="ex-founder-lead">Founder of Edit Theory, an independent practice focused on thoughtful automation, AI-powered workflows and purposeful web experiences.</p>
          <p className="ex-founder-body">My work brings together technology and the way people actually get things done. I’m particularly interested in the moments where a good system makes a real difference: an enquiry that gets a timely response, a follow-up that doesn’t get lost, or a process that feels simpler for everyone involved.</p>
          <p className="ex-founder-body">I take each build from the idea and workflow through to the tools, logic and experience behind it. My current focus is on n8n, applied AI and web development, with an emphasis on making every part useful, considered and easy to work with.</p>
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
