import Reveal from '../components/Reveal';
import { siteInfo } from '../data/siteData';

export default function About() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[720px]">
        <Reveal>
          <p className="text-[0.75rem] tracking-[0.18em] uppercase text-ink/60">
            About
          </p>

          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.2] tracking-[0.015em] text-ink sm:text-[3.25rem]">
            {siteInfo.aboutStatement}
          </h1>
        </Reveal>

        <Reveal delay={100} className="mt-12 border-t border-ink/15 pt-10">
          <p className="text-[0.75rem] tracking-[0.16em] uppercase text-ink/55">
            From {siteInfo.location}
          </p>
          <p className="mt-4 max-w-[56ch] text-[1rem] leading-relaxed text-ink/75">
            {siteInfo.founderStoryPlaceholder}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
