import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { Film } from '@/data/films';

const PLAYER_ORIGIN = 'https://www.youtube-nocookie.com';

/**
 * The films have captions in the picture, and YouTube turns its own on over them (cc_load_policy=0 doesn't stop it).
 * Ask the player to start with them off, by message so that no YouTube script runs on our page. It's asked once,
 * when the player reports its captions are loaded, so the CC button stays the visitor's. Returns a cleanup function.
 */
const startWithCaptionsOff = (iframe: HTMLIFrameElement) => {
  // '*' because the frame is still blank for the first few messages. They carry nothing private.
  const send = (message: object) =>
    iframe.contentWindow?.postMessage(JSON.stringify({ ...message, id: 1, channel: 'widget' }), '*');

  // The player ignores messages until its script is running, so keep saying hello until it answers. Waiting for the
  // frame's load event instead is too late on a slow connection: captions can show first.
  const hello = window.setInterval(() => send({ event: 'listening' }), 100);

  const stop = () => {
    window.clearInterval(hello);
    window.removeEventListener('message', onMessage);
  };

  const onMessage = (event: MessageEvent) => {
    if (event.origin !== PLAYER_ORIGIN || event.source !== iframe.contentWindow) return;
    window.clearInterval(hello);
    let data;
    try {
      data = JSON.parse(event.data);
    } catch {
      return;
    }
    if (data?.event === 'apiInfoDelivery' && data.info?.namespaces?.includes('captions')) {
      send({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] });
      stop();
    }
  };

  window.addEventListener('message', onMessage);
  return stop;
};

/**
 * Click-to-load YouTube film. Until the visitor presses play this is a local poster and a button, so nothing is
 * requested from YouTube (the cookie and privacy pages say so). Don't add a preconnect or an i.ytimg.com poster.
 */
const YouTubeFilm = ({ film }: { film: Film }) => {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // The button the visitor pressed is gone, so hand keyboard focus to the player that replaced it.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!playing || !iframe) return;
    iframe.focus({ preventScroll: true });
    return startWithCaptionsOff(iframe);
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-100 shadow-xl shadow-gray-900/10 ring-1 ring-gray-200 focus-within:ring-2 focus-within:ring-mentra-blue focus-within:ring-offset-2">
      {playing ? (
        <iframe
          ref={iframeRef}
          src={`${PLAYER_ORIGIN}/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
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
