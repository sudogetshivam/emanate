import Reveal from '../components/Reveal';
import { siteInfo } from '../data/siteData';

export default function Contact() {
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
            Contact
          </p>

          <h1 className="mt-3 font-serif text-[2.5rem] leading-tight tracking-[0.02em] sm:text-[3.25rem]">
            Get in touch
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <dl
            style={{ borderColor: 'var(--border-subtle)' }}
            className="theme-transition mt-12 border-t border-b"
          >
            <div
              style={{ borderColor: 'var(--border-subtle)' }}
              className="flex flex-col justify-between gap-2 border-b py-6 sm:flex-row sm:items-center"
            >
              <dt
                style={{ color: 'var(--text-secondary)' }}
                className="text-[0.75rem] tracking-[0.16em] uppercase"
              >
                Instagram
              </dt>
              <dd>
                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-primary)' }}
                  className="inline-flex min-h-[44px] items-center font-serif text-[1.5rem] underline decoration-current/35 underline-offset-8 transition-[opacity,text-decoration-color] duration-500 ease-emanate hover:decoration-current hover:opacity-80"
                >
                  {siteInfo.instagramHandle}
                </a>
              </dd>
            </div>

            <div
              style={{ borderColor: 'var(--border-subtle)' }}
              className="flex flex-col justify-between gap-2 border-b py-6 sm:flex-row sm:items-center"
            >
              <dt
                style={{ color: 'var(--text-secondary)' }}
                className="text-[0.75rem] tracking-[0.16em] uppercase"
              >
                Location
              </dt>
              <dd className="font-serif text-[1.5rem]">
                {siteInfo.location}
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <dt
                style={{ color: 'var(--text-secondary)' }}
                className="text-[0.75rem] tracking-[0.16em] uppercase"
              >
                Email
              </dt>
              <dd>
                <a
                  href={`mailto:${siteInfo.emailPlaceholder}`}
                  style={{ color: 'var(--text-secondary)' }}
                  className="inline-flex min-h-[44px] items-center font-serif text-[1.5rem] underline decoration-current/30 underline-offset-8 transition-[opacity,color,text-decoration-color] duration-500 ease-emanate hover:opacity-100"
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
