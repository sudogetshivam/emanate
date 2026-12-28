import MediaFrame from './MediaFrame';
import Reveal from './Reveal';
import { instagramPosts, siteInfo } from '../data/siteData';

export default function InstagramGrid() {
  return (
    <section
      aria-labelledby="instagram-heading"
      style={{
        backgroundColor: 'var(--bg-alt)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
      className="theme-transition w-full border-t px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="text-[0.75rem] tracking-[0.16em] uppercase"
            >
              {siteInfo.instagramHandle}
            </p>
            <h2
              id="instagram-heading"
              className="mt-2 font-serif text-[2rem] leading-tight tracking-[0.02em] sm:text-[2.5rem]"
            >
              From Instagram
            </h2>
          </div>

          <a
            href={siteInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
            className="group inline-flex min-h-[44px] items-center gap-2 border-b text-[0.8125rem] tracking-[0.14em] uppercase transition-[opacity,border-color] duration-500 ease-emanate hover:opacity-80"
          >
            Follow on Instagram
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-500 ease-emanate group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </Reveal>

        {/* 2 columns on mobile, 3 columns on desktop */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {instagramPosts.map((post, index) => (
            <Reveal key={post.id} delay={index * 60} className="relative z-30 h-full">
              <a
                href={post.link || siteInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
                className="card-lift group flex h-full flex-col border"
                aria-label={post.caption}
              >
                <MediaFrame
                  src={post.image}
                  alt={post.alt}
                  aspectClass="aspect-square"
                  loading="lazy"
                  badge={post.isSample ? 'Sample post' : ''}
                  placeholderLabel="Sample post"
                  imgClassName="transition-transform duration-700 ease-emanate group-hover:scale-[1.03]"
                />
                <p
                  style={{ color: 'var(--text-secondary)' }}
                  className="line-clamp-2 px-3 py-3 text-[0.8125rem] leading-relaxed sm:px-4"
                >
                  {post.caption}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
