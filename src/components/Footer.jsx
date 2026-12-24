import { siteInfo } from '../data/siteData';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-main)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)',
        paddingBottom: 'var(--footer-snow-pad)',
      }}
      className="theme-transition w-full border-t"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-8 text-[0.8125rem] tracking-[0.14em] uppercase sm:flex-row sm:px-8">
        <p style={{ color: 'var(--text-secondary)' }}>{siteInfo.location}</p>
        <a
          href={siteInfo.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-secondary)' }}
          className="inline-flex min-h-[44px] items-center border-b border-transparent transition-[color,border-color,opacity] duration-500 ease-emanate hover:border-current hover:opacity-100"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
