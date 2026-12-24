import { siteInfo } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="w-full border-t border-ink/15 bg-cream text-ink">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-8 text-[0.8125rem] tracking-[0.14em] uppercase sm:flex-row sm:px-8">
        <p className="text-ink/75">{siteInfo.location}</p>
        <a
          href={siteInfo.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center border-b border-transparent text-ink/75 transition-colors duration-500 ease-emanate hover:border-ink hover:text-ink"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
