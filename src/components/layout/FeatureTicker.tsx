import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';
import { tickerItems } from '../../data/ticker';

/** Scroll speed in CSS pixels per second — an easy reading pace. */
const SPEED = 48;

/**
 * Slim banner at the very top of the page: every feature glides right-to-left
 * and each one links to the section or card that describes it.
 *
 * The list is rendered twice and the track slides by exactly half its width,
 * so the loop is seamless. It pauses on mouse hover, on keyboard focus and
 * with the pause button; with "reduce motion" it does not move and can be
 * swiped / scrolled sideways instead.
 */
export default function FeatureTicker() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Keep the speed constant whatever the number of items or the font metrics.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const apply = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) track.style.setProperty('--ticker-duration', `${Math.round(half / SPEED)}s`);
    };
    apply();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(apply);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  const list = (copy: 0 | 1) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy === 1 || undefined}>
      {tickerItems.map((item) => (
        <li key={item.label} className="flex shrink-0 items-center">
          <Link
            to={item.to}
            tabIndex={copy === 1 ? -1 : undefined}
            className="ticker-link group/item inline-flex h-10 items-center gap-2 whitespace-nowrap px-4 text-[13px] font-semibold tracking-wide text-white/90 transition-colors duration-200 hover:text-gold-200 focus:outline-none focus-visible:text-gold-200 sm:px-5"
          >
            <item.icon
              className="h-4 w-4 shrink-0 text-gold-300 transition-transform duration-200 group-hover/item:scale-125"
              aria-hidden="true"
            />
            <span className="ticker-label">{item.label}</span>
          </Link>
          <span className="h-1 w-1 shrink-0 rotate-45 bg-gold-400/70" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      aria-label="Feature shortcuts"
      data-paused={paused || undefined}
      className="feature-ticker relative z-40 flex h-10 items-stretch bg-gradient-to-r from-plum-950 via-brand-800 to-plum-950 text-white"
    >
      {/* Label — links to the full feature list */}
      <Link
        to="/features"
        className="group/label relative z-10 hidden shrink-0 items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-500 pl-4 pr-5 text-xs font-extrabold uppercase tracking-widest text-plum-950 transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:inline-flex"
        style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)' }}
      >
        <Sparkles className="ticker-twinkle h-3.5 w-3.5" aria-hidden="true" />
        Explore features
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover/label:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>

      <div
        ref={viewportRef}
        className="ticker-viewport min-w-0 flex-1"
        onBlur={() => {
          // Keyboard focus may have scrolled the strip; reset so the loop stays seamless.
          if (viewportRef.current) viewportRef.current.scrollLeft = 0;
        }}
      >
        <div ref={trackRef} className="ticker-track flex w-max items-center">
          {list(0)}
          {list(1)}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={
          paused ? 'Resume the scrolling feature list' : 'Pause the scrolling feature list'
        }
        title={paused ? 'Resume' : 'Pause'}
        className="ticker-toggle relative z-10 flex w-10 shrink-0 items-center justify-center border-l border-white/10 text-white/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-300"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      {/* Gold hairline with a slow travelling glint */}
      <span
        className="ticker-glint pointer-events-none absolute inset-x-0 bottom-0 h-px"
        aria-hidden="true"
      />
    </nav>
  );
}
