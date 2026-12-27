import { useEffect, useRef, useState } from 'react';

const CASES = [
  ['The answer is not known', 'It does not guess.', 'The customer is told a person will confirm, and your team gets the question with the chat history.'],
  ['A customer is upset', 'A person takes over.', 'The assistant pauses for that customer and your team is alerted.'],
  ['A service is down', 'The enquiry is not dropped.', 'The failure path is agreed and tested before launch: keep the enquiry, alert your team, follow up by hand.'],
  ['Someone says stop', 'Messages stop.', 'The contact is marked and receives no further follow-ups.'],
];

const DATA = [
  ['Collected', 'Only the details the workflow needs.'],
  ['Stored', 'In accounts your business controls, wherever possible.'],
  ['Processed by', 'The messaging, AI and calling providers, named before work starts.'],
  ['Seen by', 'The people you approve. My access is removed after handover.'],
];

const STEPS = [
  ['Map', 'Your current process and where enquiries slip.', 'A written scope and cost'],
  ['Build', 'One workflow around how you already work.', 'Regular progress updates'],
  ['Test', 'Normal cases and failure cases, on sample data.', 'A walkthrough for your approval'],
  ['Hand over', 'Launch, then training for your team.', 'Accounts and instructions'],
];

export default function TrustSection() {
  const [open, setOpen] = useState(0);
  const caseScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateCaseFromScroll = () => {
      const element = caseScrollRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const scrollRange = element.offsetHeight - window.innerHeight;
      if (scrollRange <= 0) return;
      const progress = Math.min(0.999, Math.max(0, -rect.top / scrollRange));
      const nextCase = Math.min(CASES.length - 1, Math.floor(progress * CASES.length));
      setOpen(current => current === nextCase ? current : nextCase);
    };
    window.addEventListener('scroll', updateCaseFromScroll, { passive: true });
    updateCaseFromScroll();
    return () => window.removeEventListener('scroll', updateCaseFromScroll);
  }, []);

  return (
    <section id="trust-section" className="trust">
      <div className="trust-wrap">
        <p className="trust-kicker">BEFORE YOU TRUST A SYSTEM</p>
        <h2 className="font-display">What happens when it matters.</h2>

        <div className="trust-case-scroll" ref={caseScrollRef}>
          <div className="trust-case-sticky">
            <div className="trust-cases">
              <div className="trust-tabs">
                {CASES.map(([title], i) => (
                  <button key={title} type="button" aria-pressed={open === i} onClick={() => setOpen(i)}>{title}</button>
                ))}
              </div>
              <div className="trust-answer" key={open} aria-live="polite">
                <strong className="font-display">{CASES[open][1]}</strong>
                <span>{CASES[open][2]}</span>
              </div>
            </div>
          </div>
        </div>

        <h3 className="font-display">Your data</h3>
        <dl className="trust-data">
          {DATA.map(([term, text]) => (<div key={term}><dt>{term}</dt><dd>{text}</dd></div>))}
        </dl>

        <h3 className="font-display">Working together</h3>
        <ol className="trust-steps">
          {STEPS.map(([title, text, get]) => (
            <li key={title}><h4 className="font-display">{title}</h4><p>{text}</p><small>You get: {get}</small></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
