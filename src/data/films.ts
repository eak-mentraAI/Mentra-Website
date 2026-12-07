// The three demo films, finished 2026-12-07 and hosted on YouTube. Posters are stills from the final cuts. Every line
// here must be true of the film it sits beside; check the film's captions before changing one.
export interface Film {
  youtubeId: string;
  /** The film's title on YouTube; also the player's accessible title */
  title: string;
  /** The play button's accessible name */
  playLabel: string;
  /** Shown on the poster, e.g. "0:58" */
  length: string;
  /** Path without the width suffix: `${poster}-640.webp` and `${poster}-1280.webp` */
  poster: string;
  eyebrow: string;
  heading: string;
  text: string;
}

export const films = {
  overview: {
    youtubeId: '--TBF6_d0wE',
    title: 'Mentra: AI built to teach students to think without it',
    playLabel: 'Play: Mentra, AI built to teach students to think without it (58 seconds)',
    length: '0:58',
    poster: '/images/product/film-overview-poster',
    eyebrow: 'Watch the film',
    heading: 'Mentra in under a minute',
    text: 'Jordan asks for the answer, and Sprig asks a question back. Then Jordan’s teacher opens the step Jordan typed.',
  },
  teachers: {
    youtubeId: '-p5-jRoiwME',
    title: 'Mentra for teachers: see how a student got there',
    playLabel: 'Play: Mentra for teachers (2 minutes)',
    length: '2:00',
    poster: '/images/product/film-teachers-poster',
    eyebrow: 'Watch the film',
    heading: 'See how a student got there',
    text: 'Elena opens Zoe’s turns, sees which ones had help, and decides what to do with a suggested next step.',
  },
  student: {
    youtubeId: '2-AqD8dIzRA',
    title: "Mentra: in the student's seat with Sprig",
    playLabel: "Play: In the student's seat with Sprig (1 minute 53 seconds)",
    length: '1:53',
    poster: '/images/product/film-student-poster',
    eyebrow: 'Watch the film',
    heading: 'In the student’s seat with Sprig',
    text: 'Zoe wants the answer to a quadratic equation. Sprig asks what Zoe has tried, gives two hints, and Zoe takes the next step.',
  },
} satisfies Record<string, Film>;

export const FILM_DISCLOSURE =
  'Students, teachers and families are fictional; all data is synthetic. Narration is AI-generated.';
