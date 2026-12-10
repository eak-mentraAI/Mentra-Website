import React, { useId } from 'react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import YouTubeFilm from '@/components/ui/YouTubeFilm';
import { FILM_DISCLOSURE, type Film } from '@/data/films';
import { cn } from '@/lib/utils';

/** One demo film with its heading, a line on what it shows, and the disclosure every film needs beside it. */
const FilmSection = ({ film, className = 'bg-white', id }: { film: Film; className?: string; id?: string }) => {
  const headingId = useId();
  return (
    <section id={id} className={cn('py-16 sm:py-20 scroll-mt-16', className)} aria-labelledby={headingId}>
      <div className="container mx-auto px-4">
        <AnimateOnScroll className="max-w-[60rem] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mentra-blue mb-3">{film.eyebrow}</p>
            <h2 id={headingId} className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-balance">
              {film.heading}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">{film.text}</p>
          </div>
          <YouTubeFilm film={film} />
          <p className="mt-4 text-center text-xs text-gray-500 leading-relaxed">
            {FILM_DISCLOSURE} Plays from YouTube when you press play.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default FilmSection;
