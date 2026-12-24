import Reveal from '../components/Reveal';
import { siteInfo } from '../data/siteData';

export default function Contact() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[720px]">
        <Reveal>
          <p className="text-[0.75rem] tracking-[0.18em] uppercase text-ink/60">
            Contact
          </p>

          <h1 className="mt-3 font-serif text-[2.5rem] leading-tight tracking-[0.02em] text-ink sm:text-[3.25rem]">
            Get in touch
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-12 divide-y divide-ink/15 border-t border-b border-ink/15">
            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <dt className="text-[0.75rem] tracking-[0.16em] uppercase text-ink/60">
                Instagram
              </dt>
              <dd>
                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-serif text-[1.5rem] text-ink underline decoration-ink/30 underline-offset-8 transition-[opacity,text-decoration-color] duration-500 ease-emanate hover:decoration-ink hover:opacity-80"
                >
                  {siteInfo.instagramHandle}
                </a>
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <dt className="text-[0.75rem] tracking-[0.16em] uppercase text-ink/60">
                Location
              </dt>
              <dd className="font-serif text-[1.5rem] text-ink">
                {siteInfo.location}
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <dt className="text-[0.75rem] tracking-[0.16em] uppercase text-ink/60">
                Email
              </dt>
              <dd>
                <a
                  href={`mailto:${siteInfo.emailPlaceholder}`}
                  className="inline-flex min-h-[44px] items-center font-serif text-[1.5rem] text-ink/75 underline decoration-ink/25 underline-offset-8 transition-[opacity,color,text-decoration-color] duration-500 ease-emanate hover:text-ink hover:decoration-ink/70"
                >
                  {siteInfo.emailPlaceholder}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
