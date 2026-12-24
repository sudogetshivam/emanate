import Reveal from '../components/Reveal';
import { siteInfo } from '../data/siteData';

export default function About() {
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
            From {siteInfo.location}
          </p>
          <p
            style={{ color: 'var(--text-secondary)' }}
            className="mt-4 max-w-[56ch] text-[1rem] leading-relaxed"
          >
            {siteInfo.founderStoryPlaceholder}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
