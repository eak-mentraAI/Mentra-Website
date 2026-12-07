import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { Film } from '@/data/films';

/**
 * Click-to-load YouTube film. Until the visitor presses play this is a local poster and a button, so nothing is
 * requested from YouTube (the cookie and privacy pages say so). Don't add a preconnect or an i.ytimg.com poster.
 */
const YouTubeFilm = ({ film }: { film: Film }) => {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // The button the visitor pressed is gone, so hand keyboard focus to the player that replaced it.
  useEffect(() => {
    if (playing) iframeRef.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-100 shadow-xl shadow-gray-900/10 ring-1 ring-gray-200 focus-within:ring-2 focus-within:ring-mentra-blue focus-within:ring-offset-2">
      {playing ? (
        <iframe
          ref={iframeRef}
          src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={film.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={film.playLabel}
          className="group absolute inset-0 h-full w-full cursor-pointer focus:outline-none"
        >
          <img
            src={`${film.poster}-1280.webp`}
            srcSet={`${film.poster}-640.webp 640w, ${film.poster}-1280.webp 1280w`}
            sizes="(min-width: 1024px) 960px, 100vw"
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mentra-blue text-white shadow-xl ring-4 ring-white/80 transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
            </span>
          </span>
          <span
            className="absolute bottom-3 right-3 rounded-md bg-gray-900/85 px-2 py-1 text-xs font-semibold tabular-nums text-white sm:bottom-4 sm:right-4 sm:text-sm"
            aria-hidden="true"
          >
            {film.length}
          </span>
        </button>
      )}
    </div>
  );
};

export default YouTubeFilm;
