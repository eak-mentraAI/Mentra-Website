import React from 'react';
import { Play } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { ModuleFilm } from '@/data/films';

/**
 * Plays a film in a dialog, so a page can offer it without getting any longer. Like YouTubeFilm, nothing is
 * requested from YouTube until the visitor presses the trigger: the dialog's content, and with it the player, only
 * mounts while the dialog is open, and closing it stops the film. Posters are local stills, never i.ytimg.com.
 */
const FilmDialog = ({
  film,
  className,
  children,
}: {
  film: ModuleFilm;
  className: string;
  children: React.ReactNode;
}) => (
  <Dialog>
    <DialogTrigger aria-label={`Play the film: ${film.title} (${film.spokenLength})`} className={className}>
      {children}
    </DialogTrigger>
    <DialogContent className="max-w-4xl gap-3 border-0 bg-gray-950 p-3 text-white sm:p-4 [&>button]:right-3 [&>button]:top-3 [&>button]:text-white [&>button]:opacity-90">
      <DialogTitle className="pr-8 text-base font-semibold leading-snug text-white sm:text-lg">{film.title}</DialogTitle>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={film.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <DialogDescription className="text-xs leading-relaxed text-gray-400">{film.disclosure}</DialogDescription>
    </DialogContent>
  </Dialog>
);

/** A small "Watch 2:09" pill, for a film that sits beside a line of text. */
const FilmDialogButton = ({ film, className = '' }: { film: ModuleFilm; className?: string }) => (
  <FilmDialog
    film={film}
    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-mentra-blue/30 bg-white px-2.5 py-1 text-xs font-semibold text-mentra-blue transition-colors hover:bg-mentra-blue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-mentra-blue focus-visible:ring-offset-2 motion-reduce:transition-none ${className}`}
  >
    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
    <span aria-hidden="true">
      Watch <span className="tabular-nums">{film.length}</span>
    </span>
  </FilmDialog>
);

/** A poster card: the film's still, its length and a caption. The whole card plays the film. */
export const FilmCard = ({
  film,
  eyebrow,
  name,
  line,
}: {
  film: ModuleFilm;
  eyebrow: string;
  name: string;
  line: string;
}) => (
  <FilmDialog
    film={film}
    className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-mentra-blue focus-visible:ring-offset-2 motion-reduce:transition-none"
  >
    <span className="relative block aspect-video w-full overflow-hidden bg-gray-100" aria-hidden="true">
      <img
        src={`${film.poster}-640.webp`}
        srcSet={`${film.poster}-640.webp 640w, ${film.poster}-1280.webp 1280w`}
        sizes="(min-width: 1024px) 320px, 80vw"
        alt=""
        width={640}
        height={360}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-gray-900/0 transition-colors group-hover:bg-gray-900/10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mentra-blue text-white shadow-lg ring-4 ring-white/80 transition-transform group-hover:scale-105 motion-reduce:transition-none">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </span>
      <span className="absolute bottom-2 right-2 rounded-md bg-gray-900/85 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-white">
        {film.length}
      </span>
    </span>
    <span className="flex flex-1 flex-col p-4" aria-hidden="true">
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mentra-blue">{eyebrow}</span>
      <span className="mt-1 font-semibold text-gray-900">{name}</span>
      <span className="mt-1 text-sm leading-snug text-gray-600">{line}</span>
    </span>
  </FilmDialog>
);

export default FilmDialogButton;
