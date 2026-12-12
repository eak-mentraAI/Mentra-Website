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

// The nine module films, finished 2026-12-11 and public on YouTube. Each plays in a dialog from a button beside its
// module, so the homepage gets no longer. Titles match YouTube; each disclosure is the film's own end card, word for
// word (mentra-demo-recordings/upload-2026-12-11/YOUTUBE.md). Lengths are YouTube's.
export interface ModuleFilm {
  youtubeId: string;
  title: string;
  length: string;
  /** Spoken length for the button's accessible name, e.g. "2 minutes" */
  spokenLength: string;
  /** Local still from the film, path without the width suffix: `${poster}-640.webp` and `${poster}-1280.webp` */
  poster: string;
  disclosure: string;
}

export const moduleFilms = {
  investigations: {
    youtubeId: 'VxWGX7RNJQY',
    title: 'Mentra Investigations: checking a claim before you believe it',
    length: '1:55',
    spokenLength: '2 minutes',
    poster: '/images/product/film-investigations-poster',
    disclosure:
      "Recorded December 2026 on the Mentra pilot. Leo and Elena are fictional; all data is synthetic. Leo's answers and reasoning were written by our team; Sprig's questions and reflection are real outputs, unedited. Narration is AI-generated. Some settings shown may differ from what your district has; ask us what is on.",
  },
  signalNoise: {
    youtubeId: 'E0fkNtOVGKg',
    title: 'Mentra Signal & Noise: weighing answers and deciding which to trust',
    length: '2:06',
    spokenLength: '2 minutes',
    poster: '/images/product/film-signal-noise-poster',
    disclosure:
      "Recorded December 2026 on the Mentra pilot. Ava and Elena are fictional; all data is synthetic. Ava's choices and words were written by our team in response to the live output. Sprig's pieces and coaching are real, unedited output. Elena's view was filmed after a later run of the same challenge. Narration is AI-generated.",
  },
  freeExplore: {
    youtubeId: 'WK95DX1WQ2M',
    title: 'Mentra Free Explore: asking your own questions, and following them',
    length: '2:01',
    spokenLength: '2 minutes',
    poster: '/images/product/film-free-explore-poster',
    disclosure:
      "Recorded December 2026. Students, teachers and families are fictional; all data is synthetic. Priya's questions, answer and reflection were written by our team; Sprig's replies are real outputs, unedited. Narration is AI-generated. Some settings shown may differ from what your district has; ask us what is on.",
  },
  contextCoding: {
    youtubeId: 'odvxr7a0DyY',
    title: 'Mentra Context Coding: checking that a program does what you meant',
    length: '2:01',
    spokenLength: '2 minutes',
    poster: '/images/product/film-context-coding-poster',
    disclosure:
      "Recorded December 2026. Students and families are fictional; all data is synthetic. Priya's plan, code and checks were written by our team; Sprig's reply and Sprig's version are real outputs, unedited. Narration is AI-generated. Some settings shown may differ from what your district has; ask us what is on.",
  },
  promptEngineering: {
    youtubeId: 'mXRivDPGR9Y',
    title: 'Mentra Prompt Engineering: telling an AI clearly what you want',
    length: '1:52',
    spokenLength: '2 minutes',
    poster: '/images/product/film-prompt-engineering-poster',
    disclosure:
      "Recorded December 2026. Students and families are fictional; all data is synthetic. Priya's prompts were written by our team; Sprig's feedback is a real output, unedited. Narration is AI-generated. Some settings shown may differ from what your district has; ask us what is on.",
  },
  workflowBuilder: {
    youtubeId: 'WkOCwkSWToo',
    title: 'Mentra Workflow Builder: directing a team of AI agents',
    length: '1:59',
    spokenLength: '2 minutes',
    poster: '/images/product/film-workflow-builder-poster',
    disclosure:
      "Recorded December 2026 on the Mentra pilot. Jordan is a simulated student: Jordan's goal, prompts, answer and revision were written by our team in response to the live output. Every agent and Sprig line shown is real, unedited output from one run. All data is synthetic. Narration is AI-generated.",
  },
  journaling: {
    youtubeId: 'jlyZctUUoEM',
    title: 'Mentra Journaling: noticing what you feel, and choosing what to do with it',
    length: '1:53',
    spokenLength: '2 minutes',
    poster: '/images/product/film-journaling-poster',
    disclosure:
      "Recorded December 2026. Students and families are fictional; all data is synthetic. Priya's entry was written by our team; Sprig's reading is a real output, unedited. The card on what adults see was made for this video. Narration is AI-generated. Some settings shown may differ from what your district has; ask us what is on.",
  },
  myGoals: {
    youtubeId: 'W7-OruhObOY',
    title: 'Mentra My Goals: steering your own learning',
    length: '1:57',
    spokenLength: '2 minutes',
    poster: '/images/product/film-my-goals-poster',
    disclosure:
      "Recorded December 2026 on the Mentra pilot. Jordan and Sam are fictional; all data is synthetic. Jordan's goal and check-ins were written by our team in response to the live output. Sprig's goal checks are real, unedited output. Check-ins were filmed the same day. Narration is AI-generated.",
  },
  assignments: {
    youtubeId: 'MUBChsZk8ts',
    title: 'Mentra Assignments: knowing what you know, and when to ask for help',
    length: '2:09',
    spokenLength: '2 minutes',
    poster: '/images/product/film-assignments-poster',
    disclosure:
      "Recorded December 2026 on the Mentra pilot. Zoe and Elena are fictional; all data is synthetic. Zoe's answers and reasoning were written by our team; Sprig's hint is a real output, unedited. Narration is AI-generated. Some settings shown may differ from what your district has; ask us what is on.",
  },
} satisfies Record<string, ModuleFilm>;
