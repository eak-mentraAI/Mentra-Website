import React from 'react';
import { Play } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { ModuleFilm } from '@/data/films';

/**
 * A small "Watch" button that plays a film in a dialog, so a page can offer a film without getting any longer.
 * Like YouTubeFilm, nothing is requested from YouTube until the visitor presses the button: the dialog's content,
 * and with it the player, only mounts while the dialog is open, and closing it stops the film.
 */
const FilmDialogButton = ({ film, className = '' }: { film: ModuleFilm; className?: string }) => (
  <Dialog>
    <DialogTrigger
      aria-label={`Play the film: ${film.title} (${film.spokenLength})`}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-mentra-blue/30 bg-white px-2.5 py-1 text-xs font-semibold text-mentra-blue transition-colors hover:bg-mentra-blue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-mentra-blue focus-visible:ring-offset-2 motion-reduce:transition-none ${className}`}
    >
      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
      <span aria-hidden="true">
        Watch <span className="tabular-nums">{film.length}</span>
      </span>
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

export default FilmDialogButton;
