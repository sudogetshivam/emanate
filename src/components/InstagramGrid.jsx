import MediaFrame from './MediaFrame';
import Reveal from './Reveal';
import { instagramPosts, siteInfo } from '../data/siteData';

export default function InstagramGrid() {
  return (
    <section
      aria-labelledby="instagram-heading"
      className="w-full border-t border-ink/15 bg-mist/60 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.75rem] tracking-[0.16em] uppercase text-ink/60">
              {siteInfo.instagramHandle}
            </p>
            <h2
              id="instagram-heading"
              className="mt-2 font-serif text-[2rem] leading-tight tracking-[0.02em] text-ink sm:text-[2.5rem]"
            >
              From Instagram
            </h2>
          </div>

          <a
            href={siteInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center border-b border-ink/40 text-[0.8125rem] tracking-[0.14em] uppercase text-ink transition-[opacity,border-color] duration-500 ease-emanate hover:border-ink hover:opacity-80"
          >
            Follow on Instagram
          </a>
        </Reveal>

        {/* 2 columns on mobile, 3 columns on desktop */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {instagramPosts.map((post, index) => (
            <Reveal key={post.id} delay={index * 60} className="h-full">
              <a
                href={post.link || siteInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col border border-ink/12 bg-cream transition-[border-color,transform] duration-500 ease-emanate hover:border-ink/35 active:scale-[0.99]"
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
                <p className="line-clamp-2 px-3 py-3 text-[0.8125rem] leading-relaxed text-ink/75 sm:px-4">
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
