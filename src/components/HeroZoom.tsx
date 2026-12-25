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
          <p className="ex-kicker">A LITTLE ABOUT ME</p>
          <h2 id="about-founder-heading" className="ex-founder-heading">Hi, I'm Samhita.</h2>
          <p className="ex-founder-lead">I started Edit Theory as a space to build practical digital tools and automation systems.</p>
          <p className="ex-founder-body">I'm currently developing my skills and working on projects around n8n, AI workflows and web development. I'm at the beginning of this journey, building, testing and improving my work as I go.</p>
          <p className="ex-founder-body">Edit Theory is something I'm building independently. If you're curious about working together, you can get in touch and tell me what you're trying to solve.</p>
        </div>
        <figure className="about-portrait ex-founder-portrait">
          <div className="ex-founder-photo-frame">
            <img src="/images/sam.jpeg" alt="Samhita" />
          </div>
          <figcaption>
            <strong>Samhita</strong>
            <span>Founder, Edit Theory</span>
          </figcaption>
        </figure>
      </div>
    </section>
  </>;
}
