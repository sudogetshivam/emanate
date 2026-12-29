import { useState } from 'react';
import Reveal from '../components/Reveal';
import { siteInfo } from '../data/siteData';

const faqItems = [
  {
    question: 'What is EMA-nate?',
    answer:
      'EMA-nate is a candle brand from Gangtok. We hand-pour Blue Vanilla soy candles in two editions — Classic and Gift — and our name means to radiate scent or light.',
  },
  {
    question: 'What is the difference between the Classic Edition and the Gift Edition?',
    answer:
      'The Classic Edition is a 100 ml candle in a folding box with standard packaging and a cotton wick. The Gift Edition is a 220 ml candle in a premium rigid box, with vanilla scent and added toppings plus a wooden wick. Gift Edition is marked Coming Soon for now.',
  },
  {
    question: 'What does Blue Vanilla smell like?',
    answer:
      'Blue Vanilla is a soft, creamy vanilla scent — calm and comforting, sweet enough to notice, and gentle enough for everyday moments.',
  },
  {
    question: 'Are the candles made with soy wax?',
    answer:
      'Yes. Every EMA-nate candle is hand-poured using soy wax in Gangtok.',
  },
  {
    question: 'How do I pay?',
    answer:
      'There is no payment on this website. We confirm payment with you in Instagram DMs.',
  },
  {
    question: 'How much is delivery?',
    answer:
      'Send us your city in the DM and we will tell you the charge and timing.',
  },
  {
    question: 'Is my order confirmed once I tap the button?',
    answer:
      'Not yet. It is confirmed after you send the message and we reply.',
  },
  {
    question: 'How should I care for my candle?',
    answer:
      'Trim the wick to about 5 mm before each burn, let the first burn melt the wax evenly across the top (about two hours), and keep it away from drafts, pets, and anything flammable. Never leave a candle unattended, and let the glass cool fully before relighting.',
  },
  {
    question: 'Does Kuro bite?',
    answer:
      "Only if you're a snack, a shoelace, or standing between him and a warm nap spot. Humans are safe — Kuro prefers to wound your pride with a well-timed stare.",
  },
];

function FaqItem({ item, index, isOpen, onToggle }) {
  const buttonId = `faq-question-${index}`;
  const panelId = `faq-answer-${index}`;

  return (
    <div
      style={{ borderColor: 'var(--border-subtle)' }}
      className={`faq-item theme-transition border-b ${isOpen ? 'is-open' : ''}`}
    >
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          style={{ color: 'var(--text-primary)' }}
          className="faq-trigger group flex w-full items-center justify-between gap-4 py-5 text-left text-[0.9375rem] leading-snug sm:text-[1rem]"
        >
          <span>{item.question}</span>
          <span
            aria-hidden="true"
            className="faq-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        className={`faq-panel ${isOpen ? 'is-open' : ''}`}
      >
        <div className="faq-panel-inner">
          <p
            style={{ color: 'var(--text-secondary)' }}
            className="faq-panel-content pb-5 pr-10 text-[0.9375rem] leading-relaxed sm:pb-6 sm:text-[1rem]"
          >
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      style={{ color: 'var(--text-primary)' }}
      className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[720px]">
        <Reveal>
          <p
            style={{ color: 'var(--text-secondary)' }}
            className="text-[0.75rem] tracking-[0.18em] uppercase"
          >
            About
          </p>

          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.2] tracking-[0.015em] sm:text-[3.25rem]">
            {siteInfo.aboutStatement}
          </h1>
        </Reveal>

        <Reveal
          delay={100}
          style={{ borderColor: 'var(--border-subtle)' }}
          className="theme-transition mt-12 border-t pt-10"
        >
          <p
            style={{ color: 'var(--text-secondary)' }}
            className="text-[0.75rem] tracking-[0.16em] uppercase"
          >
            {siteInfo.ourStory.eyebrow}
          </p>
          <h2
            id="our-story-heading"
            className="mt-3 font-serif text-[2rem] leading-tight tracking-[0.02em] sm:text-[2.75rem]"
          >
            {siteInfo.ourStory.title}
          </h2>

          <p
            style={{ color: 'var(--text-primary)' }}
            className="mt-6 max-w-[58ch] font-serif text-[1.35rem] leading-relaxed sm:text-[1.5rem]"
          >
            {siteInfo.ourStory.lead}
          </p>

          <div
            style={{ color: 'var(--text-secondary)' }}
            className="mt-6 max-w-[62ch] space-y-5 text-[1rem] leading-relaxed"
          >
            {siteInfo.ourStory.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div
            style={{ borderColor: 'var(--border-strong)' }}
            className="theme-transition mt-8 max-w-[62ch] border-l pl-5 sm:pl-6"
          >
            <p
              style={{ color: 'var(--text-primary)' }}
              className="font-serif text-[1.3rem] leading-snug sm:text-[1.5rem]"
            >
              {siteInfo.ourStory.closingLead}
            </p>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="mt-2 text-[1rem] leading-relaxed"
            >
              {siteInfo.ourStory.closing}
            </p>
          </div>
        </Reveal>

        <section
          aria-labelledby="faq-heading"
          style={{ borderColor: 'var(--border-subtle)' }}
          className="theme-transition mt-16 border-t pt-12 sm:mt-20 sm:pt-16"
        >
          <Reveal>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="text-[0.75rem] tracking-[0.18em] uppercase"
            >
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-[2rem] leading-tight tracking-[0.02em] sm:text-[2.75rem]"
            >
              Questions, Answered
            </h2>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed"
            >
              Everything you might want to know before choosing your candle.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-8">
            <div
              style={{ borderColor: 'var(--border-subtle)' }}
              className="theme-transition border-t"
            >
              {faqItems.map((item, index) => (
                <FaqItem
                  key={item.question}
                  item={item}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex((current) => (current === index ? -1 : index))
                  }
                />
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </section>
  );
}
